# ADR-0001 — Sitio estático con Astro

- **Estado**: aceptada
- **Fecha**: 2026-12-11

## Contexto

El sitio de referencia es una SPA React/Vite con todo el contenido en un único `content.ts`, publicado en GitHub Pages. La plataforma nueva necesita una página por ítem y por campo (enlaces permanentes, SEO, búsqueda), funcionar sin backend, no recoger datos y cargar rápido en conexiones modestas.

## Decisión

Astro en modo `output: 'static'`, HTML generado en build, scripts cliente mínimos como módulos (islas sin framework), despliegue en GitHub Pages o en una imagen nginx.

## Consecuencias

- (+) HTML por ruta, rendimiento y SEO; sin superficie de servidor; CSP con hashes generados por Astro.
- (+) La lógica de dominio queda en TypeScript puro reutilizable y probado.
- (−) Las interacciones complejas (simulador) se escriben con DOM directo; si crecen, evaluar una isla con framework (nuevo ADR).
- (−) GitHub Pages no admite cabeceras HTTP propias: CSP por `<meta>` (sin `frame-ancestors`). Ver [SECURITY_PLAN.md](../security/SECURITY_PLAN.md).
