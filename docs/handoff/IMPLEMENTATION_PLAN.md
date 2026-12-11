# Plan de implementación por fases (0-23)

Estado: ✅ hecho · 🟡 parcial · ⬜ pendiente. Actualizado: 2026-12-11.

| Fase | Contenido                                                      | Estado | Notas / criterio de salida                                                                                                                   |
| ---- | -------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 0    | Auditoría del sitio de referencia (5 documentos)               | ✅     | `docs/audit/`                                                                                                                                |
| 1    | Registro normativo y estados de verificación                   | 🟡     | 11 documentos; 3 con verificación parcial; DT HIS y DT curso de vida sin texto oficial.                                                      |
| 2    | Esquemas Zod y datos canónicos                                 | ✅     | `pnpm validate:data`                                                                                                                         |
| 3    | Base del proyecto: Astro, Tailwind, diseño, temas, CSP, layout | ✅     |                                                                                                                                              |
| 4    | Centro HIS + 22 páginas de ítem (M02)                          | ✅     |                                                                                                                                              |
| 5    | Centro FUA + 17 páginas de campo (M04)                         | ✅     | Campos «según material de estudio».                                                                                                          |
| 6    | Rutas, compatibilidad con rutas antiguas, SEO, sitemap         | ✅     | `/simulador/`, `/asistente/` redirigen.                                                                                                      |
| 7    | Visores HIS y FUA (M03, M05)                                   | ⬜     | SVG/HTML accesible con zonas enlazadas a cada ítem/campo; sin imitar el formato oficial como documento válido.                               |
| 8    | Biblioteca de códigos (M09)                                    | 🟡     | Hecho: CIE-10, CPMS, búsqueda, favoritos, CSV. Falta: Web Worker e índice serializado (TD-N04); catálogo prestacional completo (sin fuente). |
| 9    | Motor de reglas (M11)                                          | ✅     | 43 reglas HIS con casos.                                                                                                                     |
| 10   | Simulador HIS (M06)                                            | ✅     |                                                                                                                                              |
| 11   | Simulador FUA (M07)                                            | ⬜     | Requiere conjunto `fua` con fuente: Directiva 002-2024 V.02 (revisar anexos).                                                                |
| 12   | Simulador integrado HIS↔FUA (M08)                              | ⬜     | Reglas de consistencia `INT-…` (fecha, dx, códigos).                                                                                         |
| 13   | Curso de vida (M10)                                            | ✅     | 306 pendiente.                                                                                                                               |
| 14   | Laboratorio de auditoría (M12)                                 | ⬜     | Casos ficticios JSON con hallazgos esperados, evaluados con el motor.                                                                        |
| 15   | Academia: cursos, evaluaciones, progreso (M13)                 | ⬜     | Dexie/IndexedDB local; flashcards ya en datos; sin certificados.                                                                             |
| 16   | Biblioteca normativa (M14)                                     | ✅     |                                                                                                                                              |
| 17   | Búsqueda global, glosario, herramientas, favoritos (M15-M17)   | 🟡     | Hecho: Ctrl+K, glosario. Falta: `/herramientas/`, `/favoritos/` (vista unificada), `/academia/…`.                                            |
| 18   | PWA (Workbox)                                                  | ⬜     | Manifest listo; SW con precache versionado por build.                                                                                        |
| 19   | Seguridad y privacidad                                         | 🟡     | Hecho: CSP, Docker endurecido, borrado local. Falta: Gitleaks/CodeQL, digests.                                                               |
| 20   | Pruebas y accesibilidad                                        | ✅     | Vitest 145, E2E 16, axe 52. Falta revisión manual con lector de pantalla.                                                                    |
| 21   | CI/CD, Lighthouse CI, SBOM                                     | 🟡     | Workflows listos y SBOM generado; **CI aún no ejecutado** (sin remoto) y Lighthouse sin medir.                                               |
| 22   | Documentación y continuidad                                    | ✅     |                                                                                                                                              |
| 23   | Publicación                                                    | ⬜     | Requiere autorización del responsable para crear remoto, push y desplegar.                                                                   |

## Orden recomendado

1. Fase 21: subir a un repositorio nuevo (con autorización) y obtener la primera ejecución de CI y Lighthouse.
2. Fase 1: conseguir el documento técnico HIS oficial y pasar reglas a `verificada`.
3. Fases 7 → 11 → 12 → 14 → 15 → 18.
