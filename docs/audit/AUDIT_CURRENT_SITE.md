# Auditoría del sitio actual — «ayuda-his-fuas»

- **Sitio auditado:** https://jylmdev-cyber.github.io/ayuda-his-fuas/
- **Repositorio:** https://github.com/jylmdev-cyber/ayuda-his-fuas (commit `246a2f6`, 3 commits en total)
- **Fecha de auditoría:** 2026-12-11 (America/Lima)
- **Auditor:** agente de auditoría (Claude Code, sesión 001)
- **Método:** clonado del repositorio en un directorio aislado, lectura completa de `src/`, `public/`, `scripts/`, `tests/`, workflows y README; verificación de normas en El Peruano / gob.pe.

## 1. Resumen ejecutivo

El sitio de referencia es una aplicación Astro 5 estática, bien intencionada y con datos valiosos
(catálogos CIE-10 MINSA y CPMS importados desde fuentes oficiales). Su principal limitación es
estructural: casi todo el contenido vive en **una sola página** (`/`) con anclas, el contenido y las
reglas están acoplados en un único archivo TypeScript (`src/data/content.ts`, 969 líneas) y el motor
de reglas no tiene identificadores, severidad normativa ni trazabilidad a la fuente.

| Dimensión              | Valoración | Comentario breve                                                                                 |
| ---------------------- | ---------- | ------------------------------------------------------------------------------------------------ |
| Contenido normativo    | Media      | Fiel al «Material de estudio» 2025, pero sin numeral/página por dato y con inconsistencias (§5). |
| Catálogos              | Alta       | CIE-10 (15 057) y CPMS (10 815) con pipeline reproducible y vigencia RM 447-2024.                |
| Arquitectura           | Baja-media | Contenido, reglas y UI acoplados; sin esquemas de validación de datos.                           |
| Motor de reglas        | Media      | ~30 reglas útiles; sin ID, sin fuente, mezcla reglas normativas y heurísticas.                   |
| UX / navegación        | Media      | Página única extensa; anclas `#items` rotas desde páginas secundarias.                           |
| Accesibilidad          | Media      | Buen contraste en modo oscuro; sin skip-link, sin pruebas automatizadas.                         |
| PWA                    | Baja-media | SW manual que cachea todo; catálogos (2,7 MB) en `localStorage`.                                 |
| Seguridad / privacidad | Media      | Sin backend ni tracking, pero carga Google Fonts (petición a terceros).                          |
| Pruebas                | Media      | 29 pruebas Vitest; sin E2E, sin a11y, sin lint.                                                  |
| CI/CD                  | Media      | Deploy con permisos razonables; sin lint/a11y/Lighthouse/SBOM.                                   |

## 2. Inventario técnico

| Elemento             | Valor                                                                |
| -------------------- | -------------------------------------------------------------------- |
| Framework            | Astro `^5.16.0`, salida `static`, `base: /ayuda-his-fuas`            |
| Estilos              | Tailwind CSS 4 vía `@tailwindcss/vite`                               |
| Integraciones        | `@astrojs/sitemap`                                                   |
| Lenguaje             | TypeScript (`tsconfig` extends `astro/tsconfigs/strict`)             |
| Pruebas              | Vitest (3 archivos, 29 pruebas declaradas en README)                 |
| Gestor               | npm (`package-lock.json`)                                            |
| Hosting              | GitHub Pages vía `actions/deploy-pages@v4`                           |
| Offline              | `public/sw.js` manual (network-first en navegación, SWR en recursos) |
| Fuentes tipográficas | Google Fonts remoto (Inter, Sora)                                    |
| Iconos               | SVG inline propio (`Icon.astro`)                                     |

Detalle de páginas y componentes en [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md).

## 3. Arquitectura existente

```
src/data/content.ts        → todo el contenido (HIS, FUA, curso de vida, auditoría, glosario, flashcards, índice de búsqueda)
src/data/casos.ts          → casos de auditoría (hoja base + errores sembrados)
src/scripts/reglas-his.ts  → motor de reglas (importa content.ts)
src/scripts/*.ts           → lógica de cliente por página (vanilla, sin islas)
public/data/*.json         → catálogos compactos (tablas de cadenas + bitmask)
scripts/import-catalogos.mjs → pipeline de descarga/normalización desde files.minsa.gob.pe
```

Observaciones:

1. **Acoplamiento**: el motor de reglas lee `codeTables` de `content.ts`; las claves de formulario
   (`sim-turno`, `sim-cie`…) son el modelo de datos. Cambiar la UI rompe el motor.
2. **Sin esquemas**: los datos no se validan con Zod/JSON Schema; un error tipográfico pasa al build.
3. **Contenido no paginado**: los 22 ítems HIS y los 17 campos FUA no tienen URL propia.
4. **Lógica cliente por página**: scripts de 200-440 líneas sin pruebas unitarias propias
   (excepto reglas).

## 4. Fuentes documentales identificadas

| Fuente citada                                                        | Estado verificado (2026-12-11)                                                                                                                                                                                           | Evidencia                                                                                                             |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| «Material de estudio – Llenado de HIS y FUA» (OGTI-MINSA, 2025), PDF | **No localizado en fuente oficial**; el repo no lo incluye.                                                                                                                                                              | Pendiente: obtener PDF y registrar hash SHA-256.                                                                      |
| Documento Técnico HIS MINSA 2025 (procedimiento de registro)         | **Pendiente de verificación** (número de RM no citado).                                                                                                                                                                  | —                                                                                                                     |
| Directiva N° 002-2024-SIS/GREP-V.02 (FUA)                            | **Aprobada por RJ N° 000178-2024-SIS/J**, publicada en El Peruano el 30/11/2024; deja sin efecto la V.01 (RJ N° 000050-2024-SIS/J). La RJ no fija fecha de vigencia en su texto.                                         | https://busquedas.elperuano.pe/dispositivo/NL/2349526-1                                                               |
| Directiva N° 001-2025-SIS/GREP-V.01 (auditoría de seguros)           | Según búsqueda, aprobada por **RJ N° 000115-2025-SIS/J**; deroga desde el 01/10/2025 la DA N° 001-2016-SIS/GREP-V.03, entre otras. **Número de RJ pendiente de confirmación con el texto oficial.**                      | Resultado de búsqueda (El Peruano); requiere lectura directa.                                                         |
| Códigos prestacionales por curso de vida 301-306                     | Nota de El Peruano (05/03/2026) confirma 6 códigos (301-306) y 6 etapas: niño, adolescente, joven, adulto, adulto mayor y **prenatal**, **sin asignar código a etapa**. Documento técnico aprobatorio **no localizado**. | https://elperuano.pe/noticia/290500-atencion-mas-rapida-sis-reduce-carga-administrativa-en-consultas-del-primer-nivel |
| RM N° 975-2017/MINSA (pertenencia étnica, DA 240-MINSA/2017/INS)     | Citada; tabla completa (Anexo 2) **no incorporada**.                                                                                                                                                                     | Pendiente.                                                                                                            |
| RM 447-2024-MINSA (uso/cese CIE-10) y RM 550-2023-MINSA (CPMS)       | Usadas por el pipeline de catálogos.                                                                                                                                                                                     | `public/data/catalogos-meta.json` (generado 2026-11-19).                                                              |

> Hallazgo relacionado (no citado por el sitio): la RJ N° 000161-2026-SIS/J (El Peruano 16/10/2026)
> deroga la DA N° 002-2016-SIS/GREP-V.01 (Garantías Explícitas). No afecta directamente al
> contenido actual, pero debe registrarse en la biblioteca normativa.

## 5. Inconsistencias normativas y de datos detectadas

| ID     | Ubicación                                   | Hallazgo                                                                                                                       | Severidad | Acción propuesta                                                                                                                                                                                                       |
| ------ | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| INC-01 | `codeTables.financiador` vs ítem 9          | El ítem 9 dice «códigos 3 a 9 solo con convenio»; la nota de la tabla dice «7, 8 y 9». La tabla no lista los códigos 7, 8 y 9. | Alta      | Mostrar solo los códigos verificados; marcar 7-9 como «pendiente de verificación»; no inventar sus descripciones.                                                                                                      |
| INC-02 | `productionFormulas.extramural`             | Fórmula «Atenciones = (C + C)»: presunta errata.                                                                               | Alta      | No publicar fórmula hasta verificar con el documento técnico.                                                                                                                                                          |
| INC-03 | Regla Hb (`reglas-his.ts`) vs curso de vida | «Adolescente» = 10-19 años en la regla de Hb, pero 12-17 años en el código 302.                                                | Media     | Parametrizar rangos por fuente; marcar regla Hb como pendiente de verificación del rango.                                                                                                                              |
| INC-04 | `cursoVida.codes`                           | Código 306 omitido; la nota de prensa sugiere «prenatal», sin asignación oficial.                                              | Media     | Mostrar 306 como «pendiente de verificación normativa» sin descripción.                                                                                                                                                |
| INC-05 | Código 301                                  | Rango «Etapa de niño» con `edades 0-11` sin cita de numeral.                                                                   | Media     | Citar numeral al verificar el documento técnico.                                                                                                                                                                       |
| INC-06 | Directiva 002-2024                          | Sitio dice «vigente desde 01/06/2024 · modificación nov. 2024»; la V.02 fue aprobada el 29/11/2024 y deja sin efecto la V.01.  | Media     | Registrar ambas versiones en la biblioteca normativa con su relación.                                                                                                                                                  |
| INC-07 | Reglas de plausibilidad                     | Rangos de peso/talla/Hb/PC/PAB (p. ej. Hb 4-25 g/dL) **no provienen de la norma**.                                             | Media     | Reclasificar como «heurística educativa» (severidad advertencia, estado «no normativo»).                                                                                                                               |
| INC-08 | Ítem 13 (edad)                              | Reglas «>365 días → meses», «>23 meses → años» sin fuente.                                                                     | Media     | Igual que INC-07.                                                                                                                                                                                                      |
| INC-09 | Catálogo CIE-10                             | Mojibake en nombres de capítulo: «HEMATOPOYˆTICOS», «CONGˆNITAS».                                                              | Baja      | Corregir en la normalización (`ˆ`→`É`) y añadir prueba.                                                                                                                                                                |
| INC-10 | Ejemplo ítem 6                              | Ejemplo «DNI 25531200 — Castro» en el responsable; el mismo DNI aparece como DNI del paciente en el simulador.                 | Baja      | Usar datos sintéticos claramente ficticios y distintos.                                                                                                                                                                |
| INC-11 | Tabla etnia                                 | Solo 58 y 60; se presenta como tabla.                                                                                          | Media     | Declarar explícitamente «muestra parcial».                                                                                                                                                                             |
| INC-12 | FUA «17 campos»                             | Numeración propia del material de estudio; no verificada contra el anexo del formato FUA de la Directiva.                      | Alta      | Etiquetar como «estructura según material de estudio» hasta verificar. **Resuelta (2026-12-11)**: contrastados con los Anexos N° 01 y 03 de la DA 002-2024 V.02; la numeración 1-17 se mantiene como orden de estudio. |

## 6. Experiencia de usuario

- Página principal extensa (8 secciones) con navegación por anclas; en móvil exige mucho scroll.
- Los enlaces de la navegación (`href="#items"`, etc.) **fallan desde páginas secundarias**
  (`/simulador/`, `/catalogos/`) porque apuntan a anclas inexistentes en esa página.
- Buscador global solo en la portada, sin atajo de teclado ni agrupación.
- Sin breadcrumbs, sin tabla de contenidos contextual, sin enlaces permanentes por ítem.
- Tema oscuro por defecto sin respetar `prefers-color-scheme`.

## 7. Accesibilidad (revisión estática)

| Criterio WCAG 2.2               | Estado                                                                 |
| ------------------------------- | ---------------------------------------------------------------------- |
| 2.4.1 Saltar bloques            | No hay skip-link.                                                      |
| 1.4.3 Contraste                 | Mayormente adecuado; no medido automáticamente.                        |
| 2.1.1 Teclado                   | Lightbox y explorador sin gestión de foco verificada.                  |
| 3.3.1 Identificación de errores | El simulador lista errores, pero no los asocia con `aria-describedby`. |
| 2.3.3 / 2.2.2 Movimiento        | No se respeta `prefers-reduced-motion` de forma global.                |
| 1.3.1 Estructura                | Encabezados razonables; tablas sin `scope`.                            |

## 8. Rendimiento y PWA

- Catálogos de 1,4 MB + 1,3 MB descargados completos y guardados en `localStorage`
  (límite típico ~5 MB, bloquea el hilo principal al serializar).
- SW sin versión ligada al build: riesgo de contenido obsoleto; sin indicador de conectividad
  ni fecha de sincronización.
- Fuentes remotas de Google: bloqueo de render y petición a terceros.

## 9. Seguridad y privacidad

- Sin backend, sin cookies, sin analítica: positivo.
- Google Fonts transmite IP del usuario a un tercero: contrario a _privacy by design_.
- Workflow `verificar-fuentes.yml` con `contents: write` y `pull-requests: write`: aceptable,
  pero descarga binarios (XLSX/ZIP/PDF) de terceros y los procesa con `xlsx@0.18.5`,
  versión con avisos de seguridad conocidos (prototype pollution / ReDoS) en npm.
- Sin `SECURITY.md`, sin SBOM, sin escaneo de secretos.

## 10. Dependencias

| Paquete     | Versión | Observación                                                |
| ----------- | ------- | ---------------------------------------------------------- |
| astro       | ^5.16.0 | Versión estable actual es 7.5.1 (2 mayores de atraso).     |
| xlsx        | ^0.18.5 | Rama npm sin mantenimiento; avisos de seguridad conocidos. |
| vitest      | ^5.1.1  | Actual.                                                    |
| tailwindcss | ^4.1.0  | Actual 4.3.5.                                              |

## 11. Decisión por elemento (conservar / refactorizar / reemplazar)

| Elemento                                | Decisión                              | Reemplazo                                                                   |
| --------------------------------------- | ------------------------------------- | --------------------------------------------------------------------------- |
| Catálogos CIE-10 / CPMS (`public/data`) | **Conservar** (con corrección INC-09) | Esquema Zod + carga indexada con MiniSearch.                                |
| Pipeline `import-catalogos.mjs`         | Refactorizar (fase 8)                 | Sustituir `xlsx@0.18.5`.                                                    |
| `content.ts`                            | **Reemplazar**                        | JSON/colecciones validadas con Zod en `src/data` y `src/content`.           |
| `reglas-his.ts`                         | **Reemplazar**                        | Motor de reglas declarativo con ID, fuente y estado (`src/modules/reglas`). |
| Página única con anclas                 | Reemplazar                            | Rutas por módulo y por ítem/campo.                                          |
| Simulador                               | Refactorizar                          | `/simuladores/his/` sobre el nuevo motor.                                   |
| Asistente prestacional                  | Refactorizar (fase 13)                | `/curso-de-vida/` + herramienta.                                            |
| Casos de auditoría                      | Refactorizar (fase 14)                | `/auditoria/casos/`.                                                        |
| Modo estudio                            | Refactorizar (fase 15)                | `/academia/`.                                                               |
| Glosario                                | Conservar contenido                   | `/glosario/` con esquema.                                                   |
| SW manual                               | Reemplazar (fase 18)                  | SW versionado por build.                                                    |
| Figuras (escaneos del material)         | **No migrar aún**                     | Requieren verificar que no contengan datos personales y la licencia de uso. |

Ninguna funcionalidad se elimina sin reemplazo documentado: ver
[FUNCTIONAL_GAP_ANALYSIS.md](FUNCTIONAL_GAP_ANALYSIS.md) y [IMPROVEMENT_ROADMAP.md](IMPROVEMENT_ROADMAP.md).
