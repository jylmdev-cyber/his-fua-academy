# ADR-0002 — Versiones y cadena de suministro

- **Estado**: aceptada
- **Fecha**: 2026-12-11

## Contexto

La especificación exige versiones estables más recientes verificadas en fuentes oficiales, sin beta/RC. En el equipo de desarrollo (Windows 11) rige **Windows Application Control (WDAC)**.

Durante la instalación se observó:

1. pnpm 12 aplica `minimumReleaseAge` (antigüedad mínima de publicación) y rechazó versiones publicadas días antes.
2. `astro@7.5.1` (publicada el 2026-12-11) y `@astrojs/vite-plugin-astro@0.1.5/0.1.6` dependen de `@astrojs/compiler-binding-win32-x64-msvc@0.6.0`, cuyo binario nativo **fue bloqueado por WDAC** («Cannot find native binding»). La versión 0.5.3 del binario carga sin problema.
3. TypeScript 7 no es compatible aún con `@astrojs/check` ni con `typescript-eslint`.
4. `eslint-plugin-jsx-a11y` no admite ESLint 10.

## Decisión

- Versiones **exactas** en `package.json`; `pnpm-lock.yaml` versionado; `pnpm install --frozen-lockfile` en CI y Docker.
- Mantener `minimumReleaseAge`; exclusiones solo puntuales y documentadas en `pnpm-workspace.yaml`.
- **Fijar `astro@7.4.14`** y forzar `@astrojs/vite-plugin-astro@0.1.4` con `overrides` hasta que un binario del compilador posterior a 0.5.3 sea admitido por WDAC o firmado. **No se elude ni se desactiva el control.**
- TypeScript 6.0.3; `eslint-plugin-jsx-a11y-x` en lugar de `eslint-plugin-jsx-a11y`.
- GitHub Actions **fijadas por SHA** con el tag en comentario; Dependabot con `cooldown` de 7 días.
- SBOM CycloneDX (`pnpm sbom:generate`) y `pnpm audit --prod` en CI.

## Versiones principales

Astro 7.4.14 · Tailwind CSS 4.3.5 · TypeScript 6.0.3 · Zod 4.6.7 · MiniSearch 7.2.0 · Pagefind 1.6.0 · Vitest 5.1.2 · Playwright 1.66.0 · @axe-core/playwright 4.14.1 · ESLint 10.17.0 · Prettier 3.10.2 · Node 24 LTS · pnpm 12.29.0 · Lighthouse CI 0.16.1.

## Revisión

Revisar al publicarse Astro 7.6 o un binario del compilador nuevo: probar la carga en Windows con WDAC antes de subir versión; si funciona, retirar el `override` y actualizar este ADR.
