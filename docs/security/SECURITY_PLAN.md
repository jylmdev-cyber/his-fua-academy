# Plan de seguridad y privacidad

Alcance: sitio estático (GitHub Pages / imagen nginx), sin cuentas ni backend. Referencias: OWASP Top 10:2025, ASVS 5.0 (niveles aplicables a un sitio estático).

## Controles implementados

| Área                      | Control                                                                                                                                                                                       | Evidencia                                          |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Inyección / XSS           | Datos dinámicos con `textContent`/nodos; extractos de Pagefind reconstruidos sin HTML (solo `<mark>`); JSON incrustado con `jsonSeguro` (escapa `<`, `>`, `&`).                               | `CommandPalette.astro`, `src/lib/json.ts`          |
| CSP                       | `<meta>` generada por Astro: `default-src 'self'`, scripts con hashes + `'wasm-unsafe-eval'` (Pagefind), `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, sin orígenes externos. | `astro.config.mjs`, prueba E2E sin violaciones     |
| Fuentes                   | Locales (Fontsource), sin inlining `data:` (`assetsInlineLimit: 0`).                                                                                                                          | `astro.config.mjs`                                 |
| Cabeceras (Docker)        | `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'none'`, `X-Frame-Options: DENY`, COOP.                                                                                  | `docker/nginx.conf` (verificado con el contenedor) |
| Contenedor                | nginx sin privilegios (uid 101), FS de solo lectura, `cap_drop: ALL`, `no-new-privileges`, puerto solo en 127.0.0.1.                                                                          | `Dockerfile`, `compose.yml`                        |
| Importación de ejercicios | JSON validado y saneado; claves y longitudes acotadas; no se ejecuta contenido.                                                                                                               | `src/pages/simuladores/his.astro`                  |
| Exportación CSV           | Neutraliza fórmulas (`= + - @` y tab/CR iniciales) y escapa comillas.                                                                                                                         | `src/modules/catalogos/catalogo.ts`, pruebas       |
| Privacidad                | Sin analítica ni rastreadores; sin envío de datos; `localStorage` solo `hfa-*`; borrado en `/privacidad/`; el simulador no persiste.                                                          | Revisión de código, E2E de privacidad              |
| Cadena de suministro      | Versiones exactas, lockfile congelado, `minimumReleaseAge`, acciones por SHA, Dependabot con cooldown, `pnpm audit --prod`, SBOM CycloneDX.                                                   | `pnpm-workspace.yaml`, `.github/`                  |
| CI                        | `permissions: contents: read`; `persist-credentials: false`; despliegue solo manual.                                                                                                          | `.github/workflows/`                               |

## Limitaciones conocidas (riesgos residuales)

1. **GitHub Pages no permite cabeceras HTTP propias**: sin `frame-ancestors` (no válido en `<meta>`), sin HSTS propio (Pages fuerza HTTPS), sin `Permissions-Policy`. Riesgo de _clickjacking_ bajo: no hay acciones sensibles ni sesión.
2. Script de tema en línea: permitido por hash; cualquier cambio en él cambia el hash automáticamente (Astro), no requiere edición manual.
3. `'wasm-unsafe-eval'` es necesario para el WebAssembly de Pagefind.
4. Los catálogos se descargan completos al cliente (~MB); no contienen datos personales.
5. Un usuario podría escribir datos reales en el simulador pese a las advertencias: no se almacenan ni transmiten, se pierden al cerrar la página.

## Pendiente

- Escaneo de secretos (Gitleaks) y SAST (CodeQL/Semgrep) en CI.
- Fijar las imágenes base de Docker por digest.
- Revisión manual de accesibilidad y seguridad antes de la primera publicación.
