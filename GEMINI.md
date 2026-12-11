# GEMINI.md

Las instrucciones del proyecto están en **[AGENTS.md](AGENTS.md)** (archivo canónico para todos los agentes). Léalo completo antes de trabajar.

Resumen mínimo:

- Prioridad máxima: control normativo. Nada inventado; lo no verificado queda `pendiente` y su regla suspendida.
- Solo datos ficticios. Sin analítica ni envío de datos.
- Git local con identidad `jimdev <jylmdev@gmail.com>` y Conventional Commits. Sin push sin autorización.
- Verificación: `pnpm validate:data && pnpm check && pnpm lint && pnpm test && pnpm build && pnpm test:e2e`.
- Al cerrar la sesión: actualizar `docs/handoff/` (CURRENT_STATE, TASKS, SESSION_LOG, HANDOFF) y `CHANGELOG.md`.
