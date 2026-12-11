# Decisiones

Índice de decisiones. Las de arquitectura tienen ADR en [docs/decisions/](../decisions/).

| ID       | Decisión                                                                             | Fecha      | Detalle                                                          |
| -------- | ------------------------------------------------------------------------------------ | ---------- | ---------------------------------------------------------------- |
| ADR-0001 | Sitio estático con Astro, sin backend                                                | 2026-12-11 | [ADR](../decisions/ADR-0001-sitio-estatico-astro.md)             |
| ADR-0002 | Versiones exactas, antigüedad mínima, Astro 7.4.14 fijado por WDAC, acciones por SHA | 2026-12-11 | [ADR](../decisions/ADR-0002-versiones-y-cadena-de-suministro.md) |
| ADR-0003 | `SITE_URL`/`BASE_PATH` configurables                                                 | 2026-12-11 | [ADR](../decisions/ADR-0003-ruta-base.md)                        |
| ADR-0004 | JSON + Zod en lugar de Content Collections                                           | 2026-12-11 | [ADR](../decisions/ADR-0004-datos-json-zod.md)                   |
| ADR-0005 | Estados de revisión de reglas; pendientes nunca activas                              | 2026-12-11 | [ADR](../decisions/ADR-0005-estados-de-revision-de-reglas.md)    |
| D-006    | Slugs de ítems/campos nuevos y descriptivos; rutas antiguas con redirección          | 2026-12-11 | `src/pages/simulador.astro`, `asistente.astro`                   |
| D-007    | El código 306 se muestra como pendiente, sin nombre ni rango                         | 2026-12-11 | INC-04                                                           |
| D-008    | Rangos de plausibilidad (peso, talla, Hb) no se presentan como norma                 | 2026-12-11 | INC-07                                                           |
| D-009    | Fórmula de producción extramural no se publica hasta verificar                       | 2026-12-11 | INC-02                                                           |
| D-010    | Despliegue a Pages solo manual (`workflow_dispatch`)                                 | 2026-12-11 | `.github/workflows/pages.yml`                                    |
| D-011    | El simulador no persiste datos; solo exporta/importa archivo a petición              | 2026-12-11 | Privacidad                                                       |
| D-012    | E2E locales con navegador instalado (`PW_CHANNEL`) en lugar de descargar Chromium    | 2026-12-11 | `playwright.config.ts`                                           |
