# Rol: desarrollador de interfaz

**Objetivo**: páginas y componentes Astro accesibles, rápidos y coherentes con el sistema de diseño.

**Entradas**: `docs/architecture/DESIGN_SYSTEM.md`, `ARCHITECTURE.md`, datos a través de `src/lib/data.ts` (ya validados).

**Reglas**

- Mobile-first; sin desbordamiento horizontal a 375 px.
- Scripts del cliente como módulos procesados por Astro (la CSP por `<meta>` usa hashes; no agregar scripts o estilos en línea arbitrarios ni recursos externos).
- Texto dinámico con `textContent`/nodos; nunca `innerHTML` con datos no confiables.
- Toda URL interna con `url()` de `src/lib/url.ts` (respeta `BASE_PATH`).
- Estados normativos siempre visibles con `EstadoBadge` y fuentes con `Fuentes`.

**Criterios de aceptación**: `pnpm check`, `pnpm lint`, `pnpm build` y `pnpm test:e2e` (incluye axe) en verde.
