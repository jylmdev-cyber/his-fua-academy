/**
 * Motor de reglas desacoplado de la interfaz.
 * Entrada: conjunto de reglas (JSON validado) + contexto plano por ámbito.
 * Salida: lista de resultados clasificados. Orientativo y educativo: no predice
 * la aceptación ni el financiamiento oficial de ninguna prestación.
 */
import type { Condicion, ConjuntoReglas, Regla, Resultado, ServiciosMotor } from './tipos';
import { PREDICADOS } from './predicados';
import { type Contexto, PredicadoNoEvaluable, leer } from './contexto';

export type { Contexto };

const presente = (v: string) => v !== '';

export function evaluarCondicion(c: Condicion, ctx: Contexto, srv: ServiciosMotor = {}): boolean {
  if ('todas' in c) return c.todas.every((x) => evaluarCondicion(x, ctx, srv));
  if ('alguna' in c) return c.alguna.some((x) => evaluarCondicion(x, ctx, srv));
  if ('no' in c) return !evaluarCondicion(c.no, ctx, srv);
  if ('predicado' in c) {
    const fn = PREDICADOS[c.predicado];
    if (!fn) throw new Error(`Predicado desconocido: ${c.predicado}`);
    return fn(ctx, srv);
  }
  const v = leer(ctx, c.campo);
  if ('presente' in c) return presente(v) === c.presente;
  if ('igual' in c) return v.toUpperCase() === c.igual.toUpperCase();
  if ('en' in c) return c.en.some((x) => x.toUpperCase() === v.toUpperCase());
  if ('patron' in c) return new RegExp(c.patron, 'i').test(v);
  if ('decimalesMax' in c) {
    const n = v.replace(',', '.');
    if (!/^\d+(\.\d+)?$/.test(n)) return false;
    const dec = n.split('.')[1]?.length ?? 0;
    return dec <= c.decimalesMax;
  }
  if ('enteroNoNegativo' in c) return /^\d+$/.test(v);
  return false;
}

/** Evalúa una regla en un contexto y devuelve su resultado. */
export function evaluarRegla(
  r: Regla,
  ctx: Contexto,
  ruta: string,
  srv: ServiciosMotor = {},
): Resultado | null {
  if (r.estadoRevision === 'suspendida') return null;

  const base = {
    reglaId: r.id,
    version: r.version,
    campo: r.campo,
    itemRef: r.itemRef,
    ruta,
    mensaje: r.mensaje,
    recomendacion: r.recomendacion,
    fuente: r.fuente,
    estadoRevision: r.estadoRevision,
  };

  try {
    if (r.aplicaSi && !evaluarCondicion(r.aplicaSi, ctx, srv)) return null; // no aplica
  } catch (e) {
    if (e instanceof PredicadoNoEvaluable) return { ...base, estado: 'no-evaluable' };
    throw e;
  }

  // Regla pendiente de verificación normativa: se informa, nunca se activa.
  if (r.estadoRevision === 'pendiente')
    return { ...base, estado: 'pendiente', mensaje: r.motivoEstado ?? r.mensaje };

  if (r.requiere?.some((campo) => !presente(leer(ctx, campo)))) return { ...base, estado: 'no-evaluable' };

  if (r.tipo === 'aviso') return { ...base, estado: 'informacion' };

  try {
    const ok = r.valida ? evaluarCondicion(r.valida, ctx, srv) : true;
    if (ok) return { ...base, estado: 'correcto' };
  } catch (e) {
    if (e instanceof PredicadoNoEvaluable) return { ...base, estado: 'no-evaluable' };
    throw e;
  }
  const estado =
    r.severidad === 'critico' ? 'error' : r.severidad === 'advertencia' ? 'advertencia' : 'informacion';
  return { ...base, estado };
}

export interface RegistroGenerico {
  cabecera: Record<string, string>;
  atenciones: { campos: Record<string, string>; diagnosticos: Record<string, string>[] }[];
}

/** Evalúa todas las reglas sobre un registro con cabecera, atenciones y diagnósticos. */
export function evaluarRegistro(
  conjunto: ConjuntoReglas,
  registro: RegistroGenerico,
  srv: ServiciosMotor = {},
): Resultado[] {
  const out: Resultado[] = [];
  const push = (r: Resultado | null) => r && out.push(r);
  const porAmbito = (a: Regla['ambito']) => conjunto.reglas.filter((r) => r.ambito === a);

  for (const r of porAmbito('cabecera'))
    push(evaluarRegla(r, { cabecera: registro.cabecera }, 'cabecera', srv));

  registro.atenciones.forEach((at, i) => {
    const ctxA: Contexto = { cabecera: registro.cabecera, atencion: at.campos };
    for (const r of porAmbito('atencion')) push(evaluarRegla(r, ctxA, `atencion[${i}]`, srv));
    at.diagnosticos.forEach((dx, j) => {
      for (const r of porAmbito('diagnostico'))
        push(evaluarRegla(r, { ...ctxA, dx }, `atencion[${i}].diagnosticos[${j}]`, srv));
    });
  });
  return out;
}

export interface Resumen {
  total: number;
  correcto: number;
  error: number;
  advertencia: number;
  informacion: number;
  pendiente: number;
  noEvaluable: number;
}

export function resumir(res: Resultado[]): Resumen {
  const c = (e: Resultado['estado']) => res.filter((r) => r.estado === e).length;
  return {
    total: res.length,
    correcto: c('correcto'),
    error: c('error'),
    advertencia: c('advertencia'),
    informacion: c('informacion'),
    pendiente: c('pendiente'),
    noEvaluable: c('no-evaluable'),
  };
}
