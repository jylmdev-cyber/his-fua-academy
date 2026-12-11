# Hoja de ruta de mejoras (derivada de la auditoría)

Prioridad: P0 bloqueante · P1 alta · P2 media · P3 baja.

| Prioridad | Mejora                                                                           | Fase    | Origen                 |
| --------- | -------------------------------------------------------------------------------- | ------- | ---------------------- |
| P0        | Registro normativo con estado verificado y trazabilidad por dato                 | 1-2, 16 | §4-5 auditoría         |
| P0        | Motor de reglas declarativo con ID/fuente/estado; heurísticas separadas          | 9       | INC-07, INC-08, TD-R02 |
| P0        | No publicar datos con inconsistencias sin marca «pendiente» (INC-01..04, INC-12) | todas   | §26 del prompt         |
| P1        | Rutas por módulo/ítem/campo con permalinks                                       | 4-6     | §6 auditoría           |
| P1        | Fuentes locales, CSP por meta, SECURITY.md                                       | 3, 19   | §9 auditoría           |
| P1        | Biblioteca de códigos con búsqueda sin tildes y versión visible                  | 8       | M09                    |
| P1        | Simulador HIS sobre el motor nuevo                                               | 10      | M06                    |
| P2        | Visores HTML/SVG                                                                 | 7       | M03, M05               |
| P2        | Simulador FUA e integrado                                                        | 11-12   | M07, M08               |
| P2        | Academia con repetición espaciada (IndexedDB/Dexie)                              | 15      | M13                    |
| P2        | PWA versionada por build                                                         | 18      | §8 auditoría           |
| P3        | Lighthouse CI, SBOM, enlaces                                                     | 20-21   | §21 del prompt         |

Plan detallado por fase: [docs/handoff/IMPLEMENTATION_PLAN.md](../handoff/IMPLEMENTATION_PLAN.md).
