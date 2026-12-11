# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/); versiones según [SemVer](https://semver.org/lang/es/).

## [Sin publicar]

### Cambiado

- Los 17 campos del FUA pasan de «referencial» a «verificado»: contenido reescrito con los Anexos N° 01 (formato) y N° 03 (criterios de registro) de la DA 002-2024-SIS/GREP V.02, con numeral y página. Se corrigen omisiones del material (p. ej., los tres campos de la numeración, el código de acreditación, «Referido» en Destino, «Obstetriz» y «Auxiliar de enfermería» en la leyenda del responsable).
- Lo que solo procede del material (hora en 24 horas, topes RC 06, descripción sin abreviaturas), los bloques sin criterio en la directiva y una inconsistencia interna (1.2 d/e) se muestran como notas separadas del contenido verificado.

### Añadido

- Validador de combinaciones CIE-10 · edad · sexo · código prestacional SIS (`/simuladores/combinaciones/`) con veredicto previo al registro, errores junto a cada campo, ejemplos ficticios y tabla pública de reglas con estado y fuente.
- Conjunto de reglas `combinaciones` v1.1.0 (14 reglas: 4 verificadas, 5 referenciales, 5 pendientes).
- Códigos CRED 001, 118 y 119 con su grupo de edad según la DA 002-2024-SIS/GREP V.02 (Anexo N° 03, p. 31), en `src/data/sis/prestaciones-da002.json`.
- DA 002-2024-SIS/GREP V.02 verificada contra el PDF oficial (SHA-256 registrado); se documenta que no contiene una tabla de edad o sexo por código prestacional.
- Lista OMS de categorías CIE-10 limitadas a un sexo (Vol. 2, 6.ª ed. 2019, Anexo 7.8) y registro del Volumen 2 en la biblioteca normativa con SHA-256.
- Pruebas: 60 unitarias, 3 flujos E2E y la ruta en axe.

## [0.1.0] — 2026-12-11

Primera versión de la reconstrucción a partir del sitio de referencia «ayuda-his-fuas».

### Añadido

- Auditoría inicial del sitio de referencia (12 inconsistencias INC-01..12) e inventario de contenido.
- Proyecto Astro 7 estático con TypeScript estricto, Tailwind CSS 4, CSP por `<meta>` con hashes y fuentes locales.
- Datos canónicos en JSON validados con Zod: 22 ítems HIS, 17 campos FUA, curso de vida, biblioteca normativa (11 documentos), tablas auxiliares, glosario (26 términos).
- Catálogos CIE-10 MINSA (15 057) y CPMS (10 815) con búsqueda sin tildes, filtros, favoritos, exportación CSV segura y enlaces permanentes.
- Motor de reglas declarativo (sin `eval`) y conjunto HIS v1.0.0 con 43 reglas, cada una con fuente, estado de revisión y casos de prueba.
- Simulador HIS: varias atenciones y diagnósticos, modo guiado, validación en vivo accesible, vista previa, exportar/importar JSON y vista de impresión.
- Asistente de curso de vida por edad que nunca sugiere el código 306 (pendiente).
- Búsqueda global con Pagefind (Ctrl+K), glosario, novedades, privacidad con borrado de datos locales.
- Redirecciones de las rutas antiguas `/simulador/` y `/asistente/`.
- Pruebas: Vitest (145), Playwright E2E (8 flujos × 2 dispositivos) y axe-core (13 rutas × 2 temas × 2 dispositivos).
- Docker (nginx sin privilegios, sistema de archivos de solo lectura), CI de GitHub Actions con acciones fijadas por SHA, despliegue manual a Pages, Dependabot, Lighthouse CI, SBOM CycloneDX.
- Documentación de continuidad entre agentes y ADR.

### Corregido respecto al sitio de referencia

- Mojibake en capítulos CIE-10 («HEMATOPOYˆTICOS» → «HEMATOPOYÉTICOS»).
- Identificadores reales del material sustituidos por datos ficticios.
- Vigencia de la Directiva 002-2024-SIS/GREP actualizada a la V.02 (RJ 000178-2024-SIS/J).
