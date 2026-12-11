/**
 * Validador de combinaciones CIE-10 · edad · sexo · código prestacional (antes de registrar).
 * Código puro: lo usan la página /simuladores/combinaciones/ y las pruebas.
 * Las reglas son datos (src/data/reglas/combinaciones.json); ver docs/architecture/RULE_ENGINE.md.
 */
import reglasJson from '../../data/reglas/combinaciones.json';
import { evaluarRegistro, resumir, type RegistroGenerico, type Resumen } from '../reglas/motor';
import { normalizarCodigo } from '../reglas/predicados';
import { ConjuntoReglas, type Resultado, type ServiciosMotor } from '../reglas/tipos';
import { edadExacta, type EdadExacta } from '../curso-vida/asistente';
import type { CodigoCursoVida, PrestacionesSisDirectiva } from '../../schemas';

export const reglasCombinaciones = ConjuntoReglas.parse(reglasJson);

export interface EntradaCombinacion {
  sexo: string; // 'F' | 'M' | ''
  fechaNacimiento: string; // AAAA-MM-DD
  fechaAtencion: string; // AAAA-MM-DD
  cie: string;
  prestacional: string;
}

export const entradaVacia = (): EntradaCombinacion => ({
  sexo: '',
  fechaNacimiento: '',
  fechaAtencion: '',
  cie: '',
  prestacional: '',
});

/** Tabla OMS (Anexo 7.8) con códigos como se imprimen (p. ej. «N73.5», «C52»). */
export interface TablaSexoOms {
  femenino: string[];
  masculino: string[];
}

/**
 * Crea la función de consulta de sexo: un código MINSA (sin punto) está incluido si comienza por un
 * código de la lista sin punto. Las listas solo contienen categorías (3 caracteres) y subcategorías (4).
 */
export function crearConsultaSexo(tabla: TablaSexoOms): (codigo: string) => 'F' | 'M' | null {
  const indice = new Map<string, 'F' | 'M'>();
  for (const c of tabla.femenino) indice.set(c.replace('.', ''), 'F');
  for (const c of tabla.masculino) indice.set(c.replace('.', ''), 'M');
  return (codigo) => {
    const c = normalizarCodigo(codigo);
    return indice.get(c.slice(0, 4)) ?? indice.get(c.slice(0, 3)) ?? null;
  };
}

type InfoPrestacion = NonNullable<ReturnType<NonNullable<ServiciosMotor['prestaciones']>['buscar']>>;

/**
 * Servicio de códigos prestacionales: códigos de curso de vida (301-306) y, opcionalmente, los códigos
 * cuyo nombre en la DA 002-2024-SIS/GREP V.02 fija un grupo de edad (001, 118, 119).
 */
export function crearConsultaPrestaciones(
  codigos: CodigoCursoVida[],
  directiva: PrestacionesSisDirectiva['codigos'] = [],
): NonNullable<ServiciosMotor['prestaciones']> {
  const mapa = new Map<string, InfoPrestacion>();
  for (const c of codigos)
    mapa.set(c.codigo, {
      min: c.edades?.min ?? null,
      max: c.edades?.max ?? null,
      pendiente: c.estado === 'pendiente',
    });
  for (const c of directiva) {
    if (mapa.has(c.codigo)) throw new Error(`Código prestacional duplicado entre fuentes: ${c.codigo}`);
    mapa.set(c.codigo, { min: c.edades.min, max: c.edades.max, pendiente: false });
  }
  return { buscar: (codigo) => mapa.get(codigo.trim()) };
}

/** Convierte la entrada en el registro genérico del motor, con la edad calculada (años cumplidos). */
export function aRegistro(e: EntradaCombinacion): { registro: RegistroGenerico; edad: EdadExacta | null } {
  const edad = edadExacta(e.fechaNacimiento, e.fechaAtencion);
  const campos = {
    sexo: e.sexo.trim().toUpperCase(),
    fechaNacimiento: e.fechaNacimiento,
    fechaAtencion: e.fechaAtencion,
    cie: normalizarCodigo(e.cie),
    prestacional: e.prestacional.trim(),
    edadAnios: edad ? String(edad.anios) : '',
  };
  return { registro: { cabecera: {}, atenciones: [{ campos, diagnosticos: [] }] }, edad };
}

export type Veredicto = 'corregir' | 'revisar' | 'incompleto' | 'sin-observaciones';

export interface Evaluacion {
  resultados: Resultado[];
  resumen: Resumen;
  edad: EdadExacta | null;
  veredicto: Veredicto;
}

/**
 * Evalúa una combinación. El veredicto es orientativo: «sin-observaciones» solo significa que las
 * reglas disponibles no encontraron problemas; nunca garantiza la aceptación por el SIS o el MINSA.
 */
export function evaluarCombinacion(e: EntradaCombinacion, srv: ServiciosMotor): Evaluacion {
  const { registro, edad } = aRegistro(e);
  const resultados = evaluarRegistro(reglasCombinaciones, registro, srv);
  const resumen = resumir(resultados);
  const veredicto: Veredicto =
    resumen.error > 0
      ? 'corregir'
      : resumen.advertencia > 0
        ? 'revisar'
        : resumen.noEvaluable > 0
          ? 'incompleto'
          : 'sin-observaciones';
  return { resultados, resumen, edad, veredicto };
}
