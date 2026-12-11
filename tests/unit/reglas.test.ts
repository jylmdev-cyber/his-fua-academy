import { describe, expect, it } from 'vitest';
import { evaluarCondicion, evaluarRegla, resumir } from '@/modules/reglas/motor';
import { normalizarCodigo } from '@/modules/reglas/predicados';
import { ConjuntoReglas, type Regla } from '@/modules/reglas/tipos';
import { aRegistroGenerico, evaluarHojaHis, hojaEjemplo, hojaVacia, reglasHis } from '@/modules/his/modelo';
import reglasJson from '@/data/reglas/his.json';
import documentos from '@/data/normativa/documentos.json';

/** Catálogo simulado para las reglas que consultan catálogos. */
const catalogo = {
  existe: (c: string) => ['Z3591', 'Z359', '85018', 'A90X'].includes(c),
  cesado: (c: string) => c === 'A90X',
};

/** Contexto base válido derivado del ejemplo ficticio. */
function contextoBase() {
  const reg = aRegistroGenerico(hojaEjemplo());
  const at = reg.atenciones[0]!;
  return { cabecera: reg.cabecera, atencion: at.campos, dx: at.diagnosticos[0]! };
}

function contextoCon(caso: Record<string, Record<string, string>>) {
  const b = contextoBase();
  return {
    cabecera: { ...b.cabecera, ...caso['cabecera'] },
    atencion: { ...b.atencion, ...caso['atencion'] },
    dx: { ...b.dx, ...caso['dx'] },
  };
}

describe('conjunto de reglas HIS', () => {
  it('valida contra el esquema (IDs únicos, motivos de estado, condiciones bien formadas)', () => {
    expect(() => ConjuntoReglas.parse(reglasJson)).not.toThrow();
  });

  it('toda regla cita una fuente registrada en la biblioteca normativa', () => {
    const ids = new Set(documentos.map((d) => d.id));
    for (const r of reglasHis.reglas) expect(ids.has(r.fuente.normaId), r.id).toBe(true);
  });

  it('toda regla tiene al menos un caso positivo y uno negativo', () => {
    for (const r of reglasHis.reglas) {
      expect(r.casos.positivos.length, r.id).toBeGreaterThan(0);
      expect(r.casos.negativos.length, r.id).toBeGreaterThan(0);
    }
  });

  const esperado = (r: Regla) => {
    if (r.estadoRevision === 'pendiente') return { pos: 'pendiente', neg: null };
    if (r.tipo === 'aviso') return { pos: 'informacion', neg: null };
    return {
      pos: 'correcto',
      neg:
        r.severidad === 'critico' ? 'error' : r.severidad === 'advertencia' ? 'advertencia' : 'informacion',
    };
  };

  describe.each(reglasHis.reglas.map((r) => [r.id, r] as const))('%s', (_id, regla) => {
    const exp = esperado(regla);
    it.each(regla.casos.positivos.map((c, i) => [i, c] as const))('caso positivo %i', (_i, caso) => {
      const res = evaluarRegla(regla, contextoCon(caso), 'test', { catalogo });
      expect(res?.estado ?? null).toBe(exp.pos);
    });
    it.each(regla.casos.negativos.map((c, i) => [i, c] as const))('caso negativo %i', (_i, caso) => {
      const res = evaluarRegla(regla, contextoCon(caso), 'test', { catalogo });
      expect(res?.estado ?? null).toBe(exp.neg);
    });
  });
});

describe('motor de reglas', () => {
  it('la hoja de ejemplo no produce errores ni advertencias', () => {
    const res = evaluarHojaHis(hojaEjemplo(), { catalogo });
    const malos = res.filter((r) => r.estado === 'error' || r.estado === 'advertencia');
    expect(malos).toEqual([]);
  });

  it('una hoja vacía produce errores críticos de cabecera', () => {
    const res = evaluarHojaHis(hojaVacia());
    const ids = res.filter((r) => r.estado === 'error').map((r) => r.reglaId);
    expect(ids).toContain('HIS-CAB-001');
    expect(ids).toContain('HIS-ATE-030');
  });

  it('sin catálogo cargado las reglas de catálogo son «no evaluable», no errores', () => {
    const res = evaluarHojaHis(hojaEjemplo());
    expect(res.find((r) => r.reglaId === 'HIS-DX-005')?.estado).toBe('no-evaluable');
  });

  it('las reglas pendientes nunca se activan como error', () => {
    const hoja = hojaEjemplo();
    hoja.atenciones[0]!.financiador = '7';
    const r = evaluarHojaHis(hoja).find((x) => x.reglaId === 'HIS-ATE-010');
    expect(r?.estado).toBe('pendiente');
    expect(r?.mensaje).toMatch(/Pendiente de verificación normativa/);
  });

  it('evalúa múltiples diagnósticos con su ruta', () => {
    const hoja = hojaEjemplo();
    hoja.atenciones[0]!.diagnosticos.push({
      descripcion: 'Dosaje de hemoglobina',
      tipo: '',
      lab: '',
      codigo: '85018',
    });
    const r = evaluarHojaHis(hoja, { catalogo }).find(
      (x) => x.reglaId === 'HIS-DX-002' && x.estado === 'error',
    );
    expect(r?.ruta).toBe('atencion[0].diagnosticos[1]');
  });

  it('resume por estado', () => {
    const s = resumir(evaluarHojaHis(hojaVacia()));
    expect(s.total).toBe(s.correcto + s.error + s.advertencia + s.informacion + s.pendiente + s.noEvaluable);
  });

  it('condiciones compuestas', () => {
    const ctx = { a: { x: '1', y: '' } };
    expect(
      evaluarCondicion(
        {
          todas: [
            { campo: 'a.x', igual: '1' },
            { campo: 'a.y', presente: false },
          ],
        },
        ctx,
      ),
    ).toBe(true);
    expect(
      evaluarCondicion(
        {
          alguna: [
            { campo: 'a.x', igual: '2' },
            { campo: 'a.y', presente: true },
          ],
        },
        ctx,
      ),
    ).toBe(false);
    expect(evaluarCondicion({ no: { campo: 'a.x', en: ['3', '4'] } }, ctx)).toBe(true);
    expect(evaluarCondicion({ campo: 'a.x', decimalesMax: 0 }, ctx)).toBe(true);
  });

  it('rechaza predicados desconocidos', () => {
    expect(() => evaluarCondicion({ predicado: 'noExiste' }, {})).toThrow(/Predicado desconocido/);
  });
});

describe('normalización de códigos', () => {
  it.each([
    ['z35.91', 'Z3591'],
    [' Z359 ', 'Z359'],
    ['59401.06', '59401.06'],
  ])('%s → %s', (a, b) => expect(normalizarCodigo(a)).toBe(b));
});
