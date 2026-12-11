# ADR-0003 — Ruta base configurable

- **Estado**: aceptada
- **Fecha**: 2026-12-11

## Contexto

GitHub Pages de proyecto sirve en `https://<usuario>.github.io/<repositorio>/`. La imagen Docker y un dominio propio sirven en la raíz. Enlaces escritos a mano con `/` rompen uno de los dos casos.

## Decisión

- `SITE_URL` y `BASE_PATH` por variables de entorno en `astro.config.mjs`; por defecto `https://jylmdev-cyber.github.io` y `/his-fua-academy`.
- `trailingSlash: 'always'` y `build.format: 'directory'`.
- Toda URL interna se construye con `url()` de `src/lib/url.ts`.
- El flujo de Pages toma `origin` y `base_path` de `actions/configure-pages`; Docker y Lighthouse CI compilan con `BASE_PATH=/`.

## Consecuencias

En desarrollo el sitio está en `http://localhost:4321/his-fua-academy/` (la raíz devuelve 404 a propósito). El nombre del repositorio de publicación puede cambiar sin tocar código.
