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

  /* ---- Validador de combinaciones (campo atencion.cie, solo CIE-10) ---- */

  /** Formato CIE-10 (no CPMS ni código prestacional). */
  cieFormatoValido(ctx) {
    return RX_CIE.test(normalizarCodigo(leer(ctx, 'atencion.cie')));
  },

  /** El código CIE-10 existe en el catálogo CIE-10 MINSA cargado. */
  cieExisteEnCatalogo(ctx, srv) {
    if (!srv.catalogo) throw new PredicadoNoEvaluable();
    return srv.catalogo.existe(normalizarCodigo(leer(ctx, 'atencion.cie')));
  },

  /** El código CIE-10 no figura como cesado (R.M. 447-2024-MINSA, Anexo 2). */
  cieNoCesado(ctx, srv) {
    if (!srv.catalogo) throw new PredicadoNoEvaluable();
    return !srv.catalogo.cesado(normalizarCodigo(leer(ctx, 'atencion.cie')));
  },

  /** El código CIE-10 figura en la lista OMS de categorías limitadas a, o más probables en, un sexo. */
  cieTieneRestriccionSexo(ctx, srv) {
    if (!srv.sexoCie) throw new PredicadoNoEvaluable();
    return srv.sexoCie(normalizarCodigo(leer(ctx, 'atencion.cie'))) !== null;
  },

  /** El sexo registrado coincide con el de la lista OMS para ese código. */
  sexoConsistenteConCie(ctx, srv) {
    if (!srv.sexoCie) throw new PredicadoNoEvaluable();
    const sexo = leer(ctx, 'atencion.sexo').toUpperCase();
    const restr = srv.sexoCie(normalizarCodigo(leer(ctx, 'atencion.cie')));
    if (!sexo) throw new PredicadoNoEvaluable();
    return restr === null || restr === sexo;
  },

  /** El código prestacional está incorporado en los datos de la plataforma. */
  prestacionalIncorporado(ctx, srv) {
    if (!srv.prestaciones) throw new PredicadoNoEvaluable();
    return srv.prestaciones.buscar(leer(ctx, 'atencion.prestacional')) !== undefined;
  },

  /** El código prestacional tiene rango de edad documentado y no está pendiente. */
  prestacionalConRangoEdad(ctx, srv) {
    if (!srv.prestaciones) throw new PredicadoNoEvaluable();
    const p = srv.prestaciones.buscar(leer(ctx, 'atencion.prestacional'));
    return p !== undefined && !p.pendiente && p.min !== null;
  },

  /** La edad cumplida (años) está dentro del rango del código prestacional. */
  edadEnRangoPrestacional(ctx, srv) {
    if (!srv.prestaciones) throw new PredicadoNoEvaluable();
    const p = srv.prestaciones.buscar(leer(ctx, 'atencion.prestacional'));
    const txt = leer(ctx, 'atencion.edadAnios');
    if (!p || p.pendiente || p.min === null || !/^\d+$/.test(txt)) throw new PredicadoNoEvaluable();
    const edad = Number(txt);
    return edad >= p.min && (p.max === null || edad <= p.max);
  },
};
