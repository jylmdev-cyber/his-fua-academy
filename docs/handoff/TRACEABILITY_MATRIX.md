# Matriz de trazabilidad

Requisito de la especificación → implementación → verificación.

| Req.    | Descripción                                   | Implementación                                                         | Verificación                                                     | Estado           |
| ------- | --------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------- |
| M01     | Landing con indicadores reales                | `src/pages/index.astro`, `src/lib/stats.ts`                            | E2E inicio; axe                                                  | ✅               |
| M02     | Centro HIS, 22 ítems con página propia        | `src/pages/his/**`, `src/data/his/items.json`                          | `datos.test.ts` (22 ítems); E2E 22 enlaces                       | ✅               |
| M03     | Visor HIS                                     | —                                                                      | —                                                                | ⬜ T-020         |
| M04     | Centro FUA, 17 campos                         | `src/pages/fua/**`, `src/data/fua/campos.json`                         | `datos.test.ts`; axe                                             | ✅ (referencial) |
| M05     | Visor FUA                                     | —                                                                      | —                                                                | ⬜ T-020         |
| M06     | Simulador HIS                                 | `src/pages/simuladores/his.astro`, `src/modules/his/`                  | E2E simulador; `reglas.test.ts`                                  | ✅               |
| M07     | Simulador FUA                                 | —                                                                      | —                                                                | ⬜ T-021         |
| M08     | Simulador integrado                           | —                                                                      | —                                                                | ⬜ T-022         |
| M09     | Biblioteca de códigos                         | `src/pages/catalogos/**`, `Explorador.astro`, `src/modules/catalogos/` | `datos.test.ts` (conteos, duplicados, CSV); E2E CIE-10           | ✅               |
| M10     | Curso de vida 301-306 sin inventar 306        | `src/pages/curso-de-vida/`, `src/modules/curso-vida/`                  | `curso-vida.test.ts`; E2E (nunca 306)                            | ✅               |
| M11     | Motor de reglas con ID, fuente, estado, casos | `src/modules/reglas/`, `src/data/reglas/his.json`                      | `reglas.test.ts` (todos los casos)                               | ✅               |
| M12     | Laboratorio de auditoría                      | —                                                                      | —                                                                | ⬜ T-023         |
| M13     | Academia                                      | `src/data/academia/flashcards.json` (datos)                            | —                                                                | ⬜ T-024         |
| M14     | Biblioteca normativa versionada               | `src/pages/normativa/`, `documentos.json`                              | `datos.test.ts`; `validate:data` (normaId)                       | ✅               |
| M15     | Búsqueda global Ctrl+K                        | `CommandPalette.astro`, Pagefind                                       | E2E Ctrl+K                                                       | ✅               |
| M16     | Glosario                                      | `src/pages/glosario.astro`                                             | `validate:data` (enlaces)                                        | ✅               |
| M17     | Herramientas y favoritos                      | Favoritos por catálogo                                                 | —                                                                | 🟡 T-025         |
| M18     | Novedades / changelog                         | `src/pages/novedades.astro`, `CHANGELOG.md`                            | axe                                                              | ✅               |
| §26     | Control normativo                             | Estados en datos y reglas; `EstadoBadge`; reglas pendientes inactivas  | `reglas.test.ts`, `datos.test.ts`                                | ✅               |
| Priv.   | Sin datos reales, sin envío, borrado local    | `/privacidad/`, simulador sin persistencia                             | E2E privacidad; `datos.test.ts` (sin identificadores originales) | ✅               |
| A11y    | WCAG 2.2 AA                                   | Componentes, contraste, foco                                           | axe 52/52; revisión manual pendiente                             | 🟡 T-030         |
| Perf.   | Lighthouse ≥ 95                               | `lighthouserc.json`, job CI                                            | Sin medir                                                        | ⬜ T-002         |
| Seg.    | CSP, sin terceros, cadena de suministro       | `astro.config.mjs`, `docker/nginx.conf`, CI                            | E2E sin violaciones CSP; contenedor verificado                   | 🟡 T-003         |
| Ops.    | Docker / Windows 11                           | `Dockerfile`, `compose.yml`, `docs/operations/DOCKER.md`               | Imagen construida y probada                                      | ✅               |
| CI/CD   | GitHub Actions y Pages                        | `.github/workflows/`                                                   | No ejecutado                                                     | 🟡 T-001         |
| Compat. | Rutas antiguas                                | `simulador.astro`, `asistente.astro`                                   | E2E redirección                                                  | ✅               |
