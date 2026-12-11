/**
 * Capa de acceso a datos para las páginas. Todo dato se valida con Zod en build:
 * un dato mal formado detiene la compilación en lugar de publicarse.
 */
import { z } from 'zod';
import {
  CursoVida,
  EntradaGlosario,
  Flashcard,
  FuaCampo,
  HisItem,
  Norma,
  Novedad,
  TablaAuxiliar,
  TablaSexoOms,
  PrestacionesSisDirectiva,
} from '../schemas';
import itemsJson from '../data/his/items.json';
import camposJson from '../data/fua/campos.json';
import hisConocimiento from '../data/his/conocimiento.json';
import fuaConocimiento from '../data/fua/conocimiento.json';
import cursoVidaJson from '../data/curso-de-vida.json';
import documentosJson from '../data/normativa/documentos.json';
import auxiliaresJson from '../data/catalogos/auxiliares.json';
import glosarioJson from '../data/glosario.json';
import flashcardsJson from '../data/academia/flashcards.json';
import novedadesJson from '../data/novedades.json';
import catalogosMeta from '../../public/data/catalogos-meta.json';
import sexoOmsJson from '../data/catalogos/cie10-sexo-oms.json';
import prestacionesDa002Json from '../data/sis/prestaciones-da002.json';
import { reglasHis } from '../modules/his/modelo';
import { reglasCombinaciones } from '../modules/combinaciones/validador';

export const hisItems = z.array(HisItem).parse(itemsJson);
export const fuaCampos = z.array(FuaCampo).parse(camposJson);
export const cursoVida = CursoVida.parse(cursoVidaJson);
export const normas = z.array(Norma).parse(documentosJson);
export const tablasAuxiliares = z.array(TablaAuxiliar).parse(auxiliaresJson);
export const glosario = z
  .array(EntradaGlosario)
  .parse(glosarioJson)
  .sort((a, b) => a.termino.localeCompare(b.termino, 'es'));
export const flashcards = z.array(Flashcard).parse(flashcardsJson);
export const novedades = z.array(Novedad).parse(novedadesJson);
export const tablaSexoOms = TablaSexoOms.parse(sexoOmsJson);
export const prestacionesDa002 = PrestacionesSisDirectiva.parse(prestacionesDa002Json);
export { hisConocimiento, fuaConocimiento, catalogosMeta, reglasHis, reglasCombinaciones };

export const gruposItems: Record<HisItem['grupo'], string> = {
  general: 'Datos generales',
  paciente: 'Datos del paciente',
  atencion: 'Datos de la atención',
};

export function norma(id: string): Norma | undefined {
  return normas.find((n) => n.id === id);
}

/** Fecha de la última revisión de contenidos (máxima fecha registrada). */
export const ultimaActualizacion = [
  ...normas.map((n) => n.fechaRevision),
  reglasHis.fechaRevision,
  reglasCombinaciones.fechaRevision,
  ...novedades.map((n) => n.fecha),
]
  .sort()
  .at(-1)!;

export const formatoFecha = (iso: string): string => {
  if (/^\d{4}$/.test(iso)) return iso;
  const [a, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat('es-PE', { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(Date.UTC(a!, (m ?? 1) - 1, d ?? 1)),
  );
};
