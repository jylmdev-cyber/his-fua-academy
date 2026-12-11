/** Construye rutas internas respetando la ruta base de GitHub Pages. */
const BASE = `${(import.meta.env.BASE_URL ?? '/').replace(/\/$/, '')}/`;

export function url(ruta = ''): string {
  const limpia = ruta.replace(/^\//, '');
  return `${BASE}${limpia}`;
}

export const base = BASE;
