# Estado actual

**Fecha**: 2026-12-11 · **Versión**: 0.1.0 · **Rama**: `main` (repositorio local, sin remoto)

## Funciona (verificado)

| Verificación                                          | Resultado                                                                                          |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `pnpm validate:data`                                  | Catálogos íntegros (SHA-256), referencias cruzadas OK, 129 pruebas de datos y reglas               |
| `pnpm test` (Vitest)                                  | 145/145                                                                                            |
| `pnpm check` (astro check)                            | 0 errores, 0 avisos                                                                                |
| `pnpm lint`                                           | Sin errores                                                                                        |
| `pnpm build`                                          | 59 páginas; Pagefind indexa 56                                                                     |
| Playwright E2E (Edge local, escritorio + Pixel 7)     | 16/16                                                                                              |
| axe-core (13 rutas × claro/oscuro × escritorio/móvil) | 52/52 sin violaciones WCAG A/AA                                                                    |
| Navegador (manual)                                    | Inicio, simulador con ejemplo, CIE-10, Ctrl+K, móvil 375 px sin desbordamiento, sin errores de CSP |
| Docker                                                | Imagen construida (~99 MB); contenedor endurecido responde 200/404 con cabeceras de seguridad      |

## No verificado

- **CI de GitHub Actions**: nunca ejecutado (no hay remoto).
- **Lighthouse**: configurado (`lighthouserc.json`) pero sin medición. No se afirma ninguna puntuación.
- Revisión manual con lector de pantalla.
- Reglas contra el documento técnico oficial: 0 de 43 en estado `verificada`.

## Módulos

Disponibles: inicio, HIS (22 ítems), FUA (17 campos), catálogos CIE-10/CPMS/prestacionales, curso de vida, simulador HIS, normativa, glosario, novedades, acerca de, privacidad, 404, búsqueda global.

No implementados: visores HIS/FUA, simuladores FUA e integrado, laboratorio de auditoría, academia, herramientas, favoritos unificados, PWA. No hay enlaces ni botones hacia ellos.

## Datos pendientes de verificación normativa

- Código 306 (nombre, rango, edades) — INC-04.
- Financiador: códigos 7-9 y alcance del convenio — INC-01 (regla HIS-ATE-010 pendiente).
- Rango de «adolescente» para Hb — INC-03 (regla HIS-ATE-029 pendiente).
- Denominaciones P/D/R del tipo de diagnóstico.
- Tabla de pertenencia étnica: muestra parcial (58, 60) — INC-11.
- 17 campos del FUA según material, no contrastados con el anexo oficial — INC-12.
- Fórmula de producción extramural no publicada — INC-02.
- RJ de aprobación de la DA 001-2025-SIS/GREP (000115-2025-SIS/J) por confirmar.

## Particularidades técnicas

- Astro fijado en 7.4.14 por bloqueo de WDAC al binario del compilador 0.6.0 ([ADR-0002](../decisions/ADR-0002-versiones-y-cadena-de-suministro.md)).
- En desarrollo el sitio está en `http://localhost:4321/his-fua-academy/`.
