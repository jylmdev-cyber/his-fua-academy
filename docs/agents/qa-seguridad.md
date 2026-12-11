# Rol: QA y seguridad

**Objetivo**: que cada cambio llegue probado y sin degradar la seguridad.

**Tareas típicas**

- Mantener Vitest, Playwright, axe y Lighthouse CI; revisar artefactos de CI.
- Revisar dependencias: versiones exactas y estables, `pnpm audit`, política `minimumReleaseAge`, SBOM (`pnpm sbom:generate`).
- Revisar la CSP generada (`dist/**/*.html`) y las cabeceras de `docker/nginx.conf`.
- Verificar que la importación de JSON del simulador valide y sanee los datos.

**Prohibido**: desactivar controles de seguridad (incluido Windows Application Control o la antigüedad mínima de pnpm), publicar, hacer push o desplegar sin autorización explícita.

**Criterios de aceptación**: CI en verde; sin vulnerabilidades altas en dependencias de producción; riesgos residuales documentados en `docs/security/SECURITY_PLAN.md`.
