/**
 * Predicados con nombre para comprobaciones que el lenguaje declarativo no expresa.
 * Cada predicado debe ser puro, determinista y tener prueba unitaria.
 */
import { type Contexto, PredicadoNoEvaluable, leer } from './contexto';
import type { ServiciosMotor } from './tipos';

export type Predicado = (ctx: Contexto, srv: ServiciosMotor) => boolean;

/** Normaliza un código: mayúsculas, sin espacios ni punto decimal CIE-10 (Z35.91 → Z3591). */
export const normalizarCodigo = (c: string): string => {
  const s = c.trim().toUpperCase().replace(/\s+/g, '');
  return /^[A-Z]\d{2}\./.test(s) ? s.replace('.', '') : s;
};

const RX_CIE = /^[A-Z]\d{2}[0-9A-Z]{0,3}$/;
const RX_CPMS = /^(\d{5}|[A-Z]\d{4})(\.\d{2})?$/;

export const PREDICADOS: Record<string, Predicado> = {
  /** El día existe para el mes y año de la cabecera (p. ej. no 30 de febrero). */
  fechaAtencionExiste(ctx) {
    const anio = Number(leer(ctx, 'cabecera.anio'));
    const mes = Number(leer(ctx, 'cabecera.mes'));
    const dia = Number(leer(ctx, 'atencion.dia'));
    if (!anio || !mes || !dia) throw new PredicadoNoEvaluable();
    const f = new Date(Date.UTC(anio, mes - 1, dia));
    return f.getUTCFullYear() === anio && f.getUTCMonth() === mes - 1 && f.getUTCDate() === dia;
  },

  /** Formato reconocible de CIE-10 (con o sin punto) o de CPMS. */
  codigoFormatoValido(ctx) {
    const c = normalizarCodigo(leer(ctx, 'dx.codigo'));
    return RX_CIE.test(c) || RX_CPMS.test(c);
  },

  /** El código existe en los catálogos cargados (CIE-10 MINSA o CPMS). */
  codigoExisteEnCatalogo(ctx, srv) {
    if (!srv.catalogo) throw new PredicadoNoEvaluable();
    const c = normalizarCodigo(leer(ctx, 'dx.codigo'));
    return srv.catalogo.existe(c) || srv.catalogo.existe(c.split('.')[0] ?? c);
  },

  /** El código no figura como cesado (R.M. 447-2024-MINSA, Anexo 2). */
  codigoNoCesado(ctx, srv) {
    if (!srv.catalogo) throw new PredicadoNoEvaluable();
    return !srv.catalogo.cesado(normalizarCodigo(leer(ctx, 'dx.codigo')));
  },
};
