# Estado actual

**Fecha**: 2026-12-11 · **Versión**: 0.1.0 · **Rama**: `main` (remoto público [jylmdev-cyber/his-fua-academy](https://github.com/jylmdev-cyber/his-fua-academy), publicado el 2026-12-11)

## Funciona (verificado)

| Verificación                                          | Resultado                                                                                          |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `pnpm validate:data`                                  | Catálogos íntegros (SHA-256), referencias cruzadas OK, 191 pruebas de datos y reglas               |
| `pnpm test` (Vitest)                                  | 207/207                                                                                            |
| `pnpm check` (astro check)                            | 0 errores, 0 avisos                                                                                |
| `pnpm lint`                                           | Sin errores                                                                                        |
| `pnpm build`                                          | 60 páginas; Pagefind indexa 57                                                                     |
| Playwright E2E (Edge local, escritorio + Pixel 7)     | 24/24                                                                                              |
| axe-core (15 rutas × claro/oscuro × escritorio/móvil) | 60/60 sin violaciones WCAG A/AA                                                                    |
| Navegador (manual)                                    | Inicio, simulador con ejemplo, CIE-10, Ctrl+K, móvil 375 px sin desbordamiento, sin errores de CSP |
| Docker                                                | Imagen construida (~99 MB); contenedor endurecido responde 200/404 con cabeceras de seguridad      |

## No verificado

- **CI de GitHub Actions**: primera ejecución lanzada el 2026-12-11 con el push inicial; resultado por revisar en la pestaña Actions. GitHub Pages aún no activado (despliegue manual).
- **Lighthouse**: configurado (`lighthouserc.json`) pero sin medición. No se afirma ninguna puntuación.
- Revisión manual con lector de pantalla.
- Reglas HIS contra el documento técnico oficial: 0 de 43 en estado `verificada`. Combinaciones: 4 de 14 verificadas (lista OMS de sexo; sexo, código de prestación y CRED 001/118/119 según la DA 002-2024 V.02).

## Módulos

Disponibles: inicio, HIS (22 ítems), FUA (17 campos), catálogos CIE-10/CPMS/prestacionales, curso de vida, simulador HIS, validador de combinaciones CIE-10/edad/sexo/código prestacional, normativa, glosario, novedades, acerca de, privacidad, 404, búsqueda global.

No implementados: visores HIS/FUA, simuladores FUA e integrado, laboratorio de auditoría, academia, herramientas, favoritos unificados, PWA. No hay enlaces ni botones hacia ellos.

## Datos pendientes de verificación normativa

- Código 306 (nombre, rango, edades) — INC-04.
- Financiador: códigos 7-9 y alcance del convenio — INC-01 (regla HIS-ATE-010 pendiente).
- Rango de «adolescente» para Hb — INC-03 (regla HIS-ATE-029 pendiente).
- Denominaciones P/D/R del tipo de diagnóstico.
- Tabla de pertenencia étnica: muestra parcial (58, 60) — INC-11.
- 17 campos del FUA: contrastados con los Anexos N° 01 y 03 de la DA 002-2024 V.02 (INC-12 resuelta). La directiva no desarrolla criterios para «Destino», «Se refiere/contrarrefiere», «Sub componente prestacional», «Atención directa» ni el formato de la «Hora»: se indica en cada campo.
- Fórmula de producción extramural no publicada — INC-02.
- RJ de aprobación de la DA 001-2025-SIS/GREP (000115-2025-SIS/J) por confirmar.

- Tabla de códigos prestacionales SIS con edad mínima, máxima y sexo: la DA 002-2024-SIS/GREP V.02, contrastada con el PDF oficial, no contiene esa tabla (sus anexos 1-5 son formatos FUA, criterios de registro y flujograma). Fuente oficial por identificar.
- Restricciones edad ↔ CIE-10 y diagnósticos admitidos por prestación: sin fuente oficial incorporada.

## Particularidades técnicas

- Astro fijado en 7.4.14 por bloqueo de WDAC al binario del compilador 0.6.0 ([ADR-0002](../decisions/ADR-0002-versiones-y-cadena-de-suministro.md)).
- En desarrollo el sitio está en `http://localhost:4321/his-fua-academy/`.
