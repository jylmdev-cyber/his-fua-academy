# Análisis de brechas funcionales

Leyenda: ✅ existe y se conserva · 🔁 existe, se refactoriza · ➕ nuevo · ⚠️ bloqueado por verificación normativa

| Módulo (prompt)              | Sitio actual                  | Brecha principal                                                                | Tipo  |
| ---------------------------- | ----------------------------- | ------------------------------------------------------------------------------- | ----- |
| M01 Landing                  | Hero + métricas fijas         | Cifras calculadas, ruta de aprendizaje, FAQ, changelog, aviso no oficial        | 🔁    |
| M02 Centro HIS               | Sección en `/`                | Página por ítem con enlace permanente, errores frecuentes, referencias por ítem | 🔁    |
| M03 Visor Hoja HIS           | Imágenes escaneadas           | Representación HTML/SVG interactiva, zoom, impresión                            | ➕    |
| M04 Centro FUA               | Sección en `/`                | Página por campo; verificación de numeración contra anexo oficial               | 🔁 ⚠️ |
| M05 Visor FUA                | Imágenes escaneadas           | Anverso/reverso interactivo                                                     | ➕ ⚠️ |
| M06 Simulador HIS            | `/simulador/` (1 atención)    | Múltiples diagnósticos, ID de regla, fuente, modo guiado, exportación           | 🔁    |
| M07 Simulador FUA            | No existe                     | Todo                                                                            | ➕    |
| M08 Simulador integrado      | No existe                     | Todo                                                                            | ➕    |
| M09 Biblioteca de códigos    | `/catalogos/`                 | Búsqueda tolerante a errores, CSV, permalinks, versión/vigencia visible         | 🔁    |
| M10 Curso de vida            | Sección + `/asistente/`       | Código 306, exclusiones, fuentes                                                | 🔁 ⚠️ |
| M11 Motor de reglas          | `reglas-his.ts`               | Reglas declarativas, versionadas, con fuente, estado y casos de prueba          | 🔁    |
| M12 Laboratorio de auditoría | `/casos/` (4 casos)           | Niveles, checklists, clasificación de observaciones                             | 🔁    |
| M13 Academia                 | `/estudio/`                   | Cursos, lecciones, repetición espaciada, rutas por perfil                       | 🔁    |
| M14 Biblioteca normativa     | Menciones sueltas             | Registro versionado con estado verificado, URL oficial, hash                    | ➕    |
| M15 Buscador global          | Buscador en portada           | Ctrl+K, agrupación, offline, todas las páginas                                  | 🔁    |
| M16 Glosario                 | `/glosario/` (26)             | Filtros alfabéticos, enlaces desde lecciones                                    | ✅ 🔁 |
| M17 Herramientas             | Comparativa + asistente       | Checklists, consulta N/C/R, fichas rápidas                                      | 🔁    |
| M18 Novedades                | No existe                     | Changelog de software, contenidos y reglas                                      | ➕    |
| PWA                          | SW manual                     | Versionado por build, indicador offline, borrado de datos locales               | 🔁    |
| Seguridad                    | Parcial                       | CSP vía meta, fuentes locales, SECURITY.md, SBOM                                | ➕    |
| Accesibilidad                | Parcial                       | Skip-link, foco, axe en CI                                                      | ➕    |
| CI/CD                        | Deploy + verificación mensual | Lint, typecheck, a11y, Lighthouse, SBOM                                         | 🔁    |
| Continuidad multiagente      | No existe                     | AGENTS.md, handoff, decisiones                                                  | ➕    |
