# ADR-0004 — Datos canónicos en JSON validados con Zod (sin Content Collections)

- **Estado**: aceptada
- **Fecha**: 2026-12-11

## Contexto

La especificación menciona Content Collections. Los datos del dominio (ítems, campos, normas, reglas, tablas) se consumen no solo en páginas Astro, sino también en el motor de reglas del navegador, en Vitest y en scripts de validación fuera de Astro.

## Decisión

Datos en `src/data/*.json`, esquemas Zod en `src/schemas/` y `src/modules/reglas/tipos.ts`, carga validada en `src/lib/data.ts` (el build falla si un dato no cumple). Content Collections queda reservado para contenido editorial en Markdown (cursos de la academia, novedades extensas) cuando exista.

## Consecuencias

- (+) Una sola definición de esquemas para build, pruebas, cliente y `pnpm validate:data`.
- (+) Los datos se importan en módulos puros sin depender de `astro:content`.
- (−) Sin la API de colecciones (referencias tipadas entre entradas): las referencias cruzadas (`normaId`, enlaces del glosario) se verifican en `scripts/validate-data.mjs`.
