# Inventario de contenido — sitio de referencia

Fecha: 2026-12-11 · Repositorio auditado: `jylmdev-cyber/ayuda-his-fuas@246a2f6`

## Rutas

| Ruta original                                             | Contenido                                                                                                                     | Ruta nueva equivalente                                                                                                 | Estado de migración |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `/`                                                       | Hero, métricas, HIS, Hoja HIS, explorador de 22 ítems, tablas de códigos, FUA, curso de vida, auditoría, figuras, comparativa | `/`, `/his/`, `/his/items/`, `/fua/`, `/fua/campos/`, `/curso-de-vida/`, `/auditoria/`, `/herramientas/` (comparativa) | Ver `TASKS.md`      |
| `/simulador/`                                             | Simulador de 22 ítems + ~30 reglas                                                                                            | `/simuladores/his/`                                                                                                    | Fase 10             |
| `/asistente/`                                             | Edad exacta + código por curso de vida                                                                                        | `/curso-de-vida/` (asistente)                                                                                          | Fase 13             |
| `/casos/`                                                 | Auditoría con errores sembrados                                                                                               | `/auditoria/casos/`                                                                                                    | Fase 14             |
| `/estudio/`                                               | 71 flashcards + quiz                                                                                                          | `/academia/`                                                                                                           | Fase 15             |
| `/catalogos/`                                             | Exploradores CIE-10 y CPMS                                                                                                    | `/catalogos/`, `/catalogos/cie10/`, `/catalogos/cpms/`                                                                 | Fase 8              |
| `/catalogos/cie10/` y `/catalogos/cie10/capitulo-*/` (22) | Capítulos estáticos SEO                                                                                                       | `/catalogos/cie10/` (+ capítulos)                                                                                      | Fase 8              |
| `/glosario/`                                              | 26 términos                                                                                                                   | `/glosario/`                                                                                                           | Fase 16             |

Compatibilidad: `/simulador/`, `/asistente/`, `/casos/`, `/estudio/` tendrán páginas de redirección
estática (`<meta http-equiv="refresh">` + enlace) hacia la ruta nueva.

## Componentes (`src/components`)

| Componente                                     | Función                                           | Destino                                     |
| ---------------------------------------------- | ------------------------------------------------- | ------------------------------------------- |
| Navbar.astro (327 l.)                          | Navegación por anclas + buscador global           | Sidebar + header + command palette          |
| Hero.astro                                     | Portada                                           | Landing M01                                 |
| Metrics.astro                                  | Cifras **escritas a mano** (22, 17, 5, 3, 20, 2)  | Cifras calculadas desde datos               |
| HisSection.astro                               | Definición, finalidad, ámbito, escenarios, acopio | `/his/`                                     |
| HojaSection.astro                              | Uso de la hoja, estructura                        | `/his/`                                     |
| ItemExplorer.astro                             | Explorador filtrable de ítems                     | `/his/items/` + páginas por ítem            |
| CodeTables.astro                               | Financiador, etnia, N/C/R                         | `/catalogos/` (tablas auxiliares)           |
| FuaSection.astro                               | Directiva 002-2024, 17 campos                     | `/fua/` + páginas por campo                 |
| CursoVidaSection.astro                         | Códigos 301-305                                   | `/curso-de-vida/`                           |
| AuditoriaSection.astro                         | Directiva 001-2025                                | `/auditoria/`                               |
| ComparativaSection.astro                       | HIS vs FUA                                        | `/herramientas/`                            |
| Figures.astro                                  | 6 imágenes escaneadas con lightbox                | Pendiente (revisión de privacidad/licencia) |
| Footer.astro, Icon.astro, SectionHeading.astro | Utilitarios                                       | Design System nuevo                         |

## Datos (`src/data/content.ts`)

| Colección                | Cantidad                         | Calidad                                                                      |
| ------------------------ | -------------------------------- | ---------------------------------------------------------------------------- |
| `hisItems`               | 22                               | Completa para el material; sin numeral/página de fuente.                     |
| `patientFields`          | 4                                | Completa.                                                                    |
| `codeTables.financiador` | 8 filas (1-6, 10, 11)            | Incompleta (7-9 ausentes, ver INC-01).                                       |
| `codeTables.etnia`       | 2 filas (58, 60)                 | **Muestra**, no catálogo.                                                    |
| `codeTables.ncr`         | 3                                | Completa.                                                                    |
| `fua.fields`             | 17                               | Según material de estudio; numeración no verificada contra el anexo oficial. |
| `fua.rules`              | 9                                | Citadas de la Directiva 002-2024 (sin numeral).                              |
| `cursoVida.codes`        | 5 (301-305)                      | 306 ausente.                                                                 |
| `cursoVida.rules`        | 5                                | Sin numeral.                                                                 |
| `auditoria.procesos`     | 3                                | Sin numeral.                                                                 |
| `glosario`               | 26                               | Definiciones derivadas del material.                                         |
| `comparativa`            | 10                               | Síntesis editorial.                                                          |
| `studyFacts`             | 14 (+ generadas → 71 flashcards) | Útil.                                                                        |
| `casos` (`casos.ts`)     | 4 casos                          | Útil, acoplado a claves `sim-*`.                                             |

## Catálogos (`public/data`)

| Archivo      | Registros                            | Fuente                                                    | Generado   |
| ------------ | ------------------------------------ | --------------------------------------------------------- | ---------- |
| `cie10.json` | 15 057 (15 037 vigentes, 20 cesados) | REUNIS Excel «VOLUMEN VIGENTE» + RM 447-2024 Anexos 1 y 2 | 2026-11-19 |
| `cpms.json`  | 10 815                               | RM 550-2023-MINSA Anexo 1                                 | 2026-11-19 |

Formato compacto: tablas de cadenas (`capitulos`, `grupos`, `estrategias`, `referencias`) y filas
como tuplas; estrategias codificadas como bitmask.

## Imágenes (`public/img`)

`hoja-his-cabecera.jpg`, `hoja-his-items.jpg`, `financiador-codigos.jpg`,
`ncr-establecimiento-servicio.jpg`, `fua-ejemplo-1.jpg`, `fua-ejemplo-2.jpg`: escaneos del material
de estudio. **No se migran** hasta verificar ausencia de datos personales reales y condiciones de uso.

## Pruebas existentes

`tests/reglas-his.test.ts`, `tests/content.test.ts`, `tests/catalogos-data.test.ts`.
