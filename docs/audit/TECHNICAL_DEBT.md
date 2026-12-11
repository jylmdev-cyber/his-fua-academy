# Deuda técnica

Incluye la heredada del sitio de referencia (TD-R*) y la del proyecto nuevo (TD-N*).
Mantener actualizada al cerrar cada sesión.

## Heredada (sitio de referencia)

| ID     | Descripción                                      | Impacto                    | Resolución                                                                 |
| ------ | ------------------------------------------------ | -------------------------- | -------------------------------------------------------------------------- |
| TD-R01 | Contenido, reglas y UI acoplados en `content.ts` | Mantenimiento costoso      | Resuelta en el diseño nuevo: datos JSON + Zod (`src/data`, `src/schemas`). |
| TD-R02 | Reglas sin ID, fuente ni estado                  | Sin trazabilidad normativa | Resuelta: `src/data/reglas/his.json` + motor `src/modules/reglas`.         |
| TD-R03 | Catálogos en `localStorage` (2,7 MB)             | Cuota y bloqueo del hilo   | Pendiente fase 8/18: Cache Storage + IndexedDB.                            |
| TD-R04 | `xlsx@0.18.5` en el pipeline                     | Avisos de seguridad        | Pendiente fase 8: sustituir por lector mantenido.                          |
| TD-R05 | Google Fonts remoto                              | Privacidad y rendimiento   | Resuelta: Fontsource local.                                                |
| TD-R06 | Mojibake en capítulos CIE-10                     | Calidad de datos           | Resuelta: normalización al copiar (`scripts/sync-catalogos.mjs`).          |
| TD-R07 | Anclas de navegación rotas desde subpáginas      | UX                         | Resuelta: rutas absolutas con `base`.                                      |
| TD-R08 | Métricas codificadas a mano                      | Cifras desactualizables    | Resuelta: `src/lib/stats.ts`.                                              |

## Proyecto nuevo

| ID     | Descripción                                                                                                                          | Plan                                            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| TD-N01 | Visores HIS/FUA aún no implementados                                                                                                 | Fase 7.                                         |
| TD-N02 | ~~E2E Playwright y axe sin navegadores~~ **Resuelta**: se ejecutan con el Edge instalado (`PW_CHANNEL=msedge`) y en CI con Chromium. | Fase 20 (hecho).                                |
| TD-N03 | PWA no implementada (manifest sí; SW no)                                                                                             | Fase 18.                                        |
| TD-N04 | Catálogos se cargan completos en cliente (sin Web Worker)                                                                            | Fase 8: worker + índice MiniSearch serializado. |
