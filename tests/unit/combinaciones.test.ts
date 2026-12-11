import { describe, expect, it } from 'vitest';
import { evaluarRegla } from '@/modules/reglas/motor';
import { ConjuntoReglas, type Regla, type ServiciosMotor } from '@/modules/reglas/tipos';
import {
  crearConsultaPrestaciones,
  crearConsultaSexo,
  entradaVacia,
  evaluarCombinacion,
  reglasCombinaciones,
} from '@/modules/combinaciones/validador';
import { CursoVida, PrestacionesSisDirectiva, TablaSexoOms } from '@/schemas';
import reglasJson from '@/data/reglas/combinaciones.json';
import sexoJson from '@/data/catalogos/cie10-sexo-oms.json';
import cursoVidaJson from '@/data/curso-de-vida.json';
import prestacionesJson from '@/data/sis/prestaciones-da002.json';
import documentos from '@/data/normativa/documentos.json';

const tabla = TablaSexoOms.parse(sexoJson);
const sexoCie = crearConsultaSexo(tabla);
const da002 = PrestacionesSisDirectiva.parse(prestacionesJson);
const prestaciones = crearConsultaPrestaciones(CursoVida.parse(cursoVidaJson).codes, da002.codigos);
/** Catálogo CIE-10 simulado (códigos sin punto). */
const catalogo = {
  existe: (c: string) => ['Z349', 'N40', 'O800', 'A90X', 'J069', 'D509'].includes(c),
  cesado: (c: string) => c === 'A90X',
};
const srv: ServiciosMotor = { catalogo, sexoCie, prestaciones };

/** Contexto base válido y ficticio: gestante de 24 años, control prenatal, código 303. */
const base = {
  sexo: 'F',
  fechaNacimiento: '2001-05-10',
  fechaAtencion: '2026-03-10',
  cie: 'Z349',
  prestacional: '303',
  edadAnios: '24',
};
const ctx = (caso: Record<string, Record<string, string>>) => ({
  cabecera: {},
  atencion: { ...base, ...caso['atencion'] },
});

describe('lista OMS de sexo (Vol. 2, Anexo 7.8)', () => {
  it('conteos según el texto oficial: 791 femeninas y 128 masculinas, sin cruces', () => {
    expect(tabla.femenino).toHaveLength(791);
    expect(tabla.masculino).toHaveLength(128);
  });

  it('coincide por categoría y por subcategoría (código MINSA sin punto)', () => {
    expect(sexoCie('Z34.9')).toBe('F'); // subcategoría listada
    expect(sexoCie('C52X')).toBe('F'); // categoría C52 listada
    expect(sexoCie('N40')).toBe('M');
    expect(sexoCie('Z3591')).toBe('F'); // extensión MINSA de Z35.9
    expect(sexoCie('D509')).toBeNull(); // no listado
    expect(sexoCie('N734')).toBe('F');
    expect(sexoCie('N738')).toBe('F');
  });

  it('no extiende una subcategoría a sus hermanas no listadas', () => {
    // E28.3, E28.8, E28.9, E28.0-E28.2 listadas; E89.4 sí, E89.0 no.
    expect(sexoCie('E894')).toBe('F');
    expect(sexoCie('E890')).toBeNull();
    // Y42.4 (anticonceptivos orales) listado; Y42.0 no.
    expect(sexoCie('Y420')).toBeNull();
  });
});

describe('conjunto de reglas de combinaciones', () => {
  it('valida contra el esquema y cita fuentes registradas', () => {
    expect(() => ConjuntoReglas.parse(reglasJson)).not.toThrow();
    const ids = new Set(documentos.map((d) => d.id));
    for (const r of reglasCombinaciones.reglas) expect(ids.has(r.fuente.normaId), r.id).toBe(true);
  });

  it('las reglas sin fuente verificable están pendientes y nunca se activan', () => {
    const pendientes = reglasCombinaciones.reglas
      .filter((r) => r.estadoRevision === 'pendiente')
      .map((r) => r.id);
    expect(pendientes).toEqual(['CMB-PRE-001', 'CMB-PRE-002', 'CMB-PRE-003', 'CMB-EDA-002', 'CMB-CMB-001']);
    for (const r of reglasCombinaciones.reglas.filter((x) => x.estadoRevision === 'pendiente'))
      expect(r.valida, r.id).toBeUndefined();
  });

  const esperado = (r: Regla) => {
    if (r.estadoRevision === 'pendiente') return { pos: 'pendiente', neg: null };
    return {
      pos: 'correcto',
      neg:
        r.severidad === 'critico' ? 'error' : r.severidad === 'advertencia' ? 'advertencia' : 'informacion',
    };
  };

  describe.each(reglasCombinaciones.reglas.map((r) => [r.id, r] as const))('%s', (_id, regla) => {
    const exp = esperado(regla);
    it.each(regla.casos.positivos.map((c, i) => [i, c] as const))('caso positivo %i', (_i, caso) => {
      expect(evaluarRegla(regla, ctx(caso), 'test', srv)?.estado ?? null).toBe(exp.pos);
    });
    it.each(regla.casos.negativos.map((c, i) => [i, c] as const))('caso negativo %i', (_i, caso) => {
      expect(evaluarRegla(regla, ctx(caso), 'test', srv)?.estado ?? null).toBe(exp.neg);
    });
  });
});

describe('evaluarCombinacion', () => {
  const entrada = {
    sexo: 'F',
    fechaNacimiento: '2001-05-10',
    fechaAtencion: '2026-03-10',
    cie: 'Z34.9',
    prestacional: '303',
  };

  it('combinación coherente: sin errores ni advertencias, con pendientes informados', () => {
    const ev = evaluarCombinacion(entrada, srv);
    expect(ev.edad).toEqual({ anios: 24, meses: 10, dias: 0 });
    expect(ev.veredicto).toBe('sin-observaciones');
    expect(ev.resumen.pendiente).toBeGreaterThan(0);
  });

  it('varón con diagnóstico de embarazo: advertencia OMS de sexo', () => {
    const ev = evaluarCombinacion({ ...entrada, sexo: 'M' }, srv);
    expect(ev.veredicto).toBe('revisar');
    expect(ev.resultados.find((r) => r.reglaId === 'CMB-SEX-001')?.estado).toBe('advertencia');
  });

  it('edad fuera del rango del curso de vida', () => {
    const ev = evaluarCombinacion({ ...entrada, fechaNacimiento: '1980-01-01' }, srv);
    expect(ev.resultados.find((r) => r.reglaId === 'CMB-EDA-001')?.estado).toBe('advertencia');
  });

  it('código CPMS en la casilla CIE-10: error por mezcla de catálogos', () => {
    const ev = evaluarCombinacion({ ...entrada, cie: '85018' }, srv);
    expect(ev.veredicto).toBe('corregir');
    expect(ev.resultados.find((r) => r.reglaId === 'CMB-DX-001')?.estado).toBe('error');
  });

  it('CRED 001/118/119: grupo de edad según la DA 002-2024 V.02 (advertencia verificada)', () => {
    const cred = { ...entrada, cie: 'Z001', fechaNacimiento: '2020-01-01' }; // 6 años
    const r118 = evaluarCombinacion({ ...cred, prestacional: '118' }, srv);
    expect(r118.resultados.find((r) => r.reglaId === 'CMB-EDA-003')?.estado).toBe('correcto');
    const r001 = evaluarCombinacion({ ...cred, prestacional: '001' }, srv);
    expect(r001.resultados.find((r) => r.reglaId === 'CMB-EDA-003')?.estado).toBe('advertencia');
    expect(r001.resultados.find((r) => r.reglaId === 'CMB-EDA-001')).toBeUndefined();
    expect(r001.resultados.find((r) => r.reglaId === 'CMB-PRE-002')).toBeUndefined();
  });

  it('código 306 y códigos no incorporados quedan pendientes, nunca en error', () => {
    for (const prestacional of ['306', '017']) {
      const ev = evaluarCombinacion({ ...entrada, prestacional }, srv);
      expect(ev.resumen.error, prestacional).toBe(0);
      expect(
        ev.resultados.find((r) => r.reglaId === 'CMB-EDA-001'),
        prestacional,
      ).toBeUndefined();
    }
  });

  it('sin catálogo cargado la existencia del código es no evaluable', () => {
    const ev = evaluarCombinacion(entrada, { sexoCie, prestaciones });
    expect(ev.resultados.find((r) => r.reglaId === 'CMB-DX-002')?.estado).toBe('no-evaluable');
    expect(ev.veredicto).toBe('incompleto');
  });

  it('entrada vacía: errores críticos', () => {
    const ev = evaluarCombinacion(entradaVacia(), srv);
    expect(ev.veredicto).toBe('corregir');
    expect(ev.resultados.filter((r) => r.estado === 'error').map((r) => r.reglaId)).toEqual(
      expect.arrayContaining(['CMB-DAT-001', 'CMB-DAT-002', 'CMB-DAT-003', 'CMB-DX-001']),
    );
  });
});

describe('códigos prestacionales de la DA 002-2024-SIS/GREP V.02', () => {
  it('solo códigos con grupo de edad literal en la directiva, citando la página', () => {
    expect(da002.codigos.map((c) => c.codigo)).toEqual(['001', '118', '119']);
    expect(da002.fuente.normaId).toBe('directiva-002-2024-sis-grep-v02');
    for (const c of da002.codigos) expect(c.pagina).toBe('31');
  });

  it('la norma está verificada con SHA-256 del PDF oficial', () => {
    const n = documentos.find((d) => d.id === 'directiva-002-2024-sis-grep-v02');
    expect(n?.estado).toBe('verificado');
    expect(n?.sha256).toMatch(/^[a-f0-9]{64}$/);
  });

  it('rechaza un código duplicado entre fuentes', () => {
    expect(() =>
      crearConsultaPrestaciones(CursoVida.parse(cursoVidaJson).codes, [
        { ...da002.codigos[0]!, codigo: '301', textoLiteral: '301' },
      ]),
    ).toThrow(/duplicado/);
  });
});
