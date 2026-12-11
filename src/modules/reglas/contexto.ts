/** Utilidades de contexto compartidas por el motor y los predicados. */
export type Contexto = Record<string, Record<string, string> | undefined>;

/** Lee «atencion.sexo» de un contexto; devuelve '' si no existe. */
export function leer(ctx: Contexto, ruta: string): string {
  const [raiz, clave] = ruta.split('.');
  if (!raiz || !clave) return '';
  return (ctx[raiz]?.[clave] ?? '').trim();
}

/** Lanzado por un predicado cuando faltan datos o servicios para evaluarlo. */
export class PredicadoNoEvaluable extends Error {}
