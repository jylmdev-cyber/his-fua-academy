# Guía de contribución

## Flujo

1. Cree una rama desde `main`: `feat/…`, `fix/…`, `docs/…`, `data/…`, `chore/…`.
2. Commits pequeños con **Conventional Commits** en español:
   `feat(simulador-his): agrega validación de turno`, `fix(catalogos): corrige orden por código`, `data(normativa): registra RJ 000178-2024-SIS/J`.
   Tipos: `feat`, `fix`, `docs`, `data`, `refactor`, `test`, `build`, `ci`, `chore`, `perf`, `style`.
3. Antes de abrir el PR: `pnpm validate:data && pnpm check && pnpm lint && pnpm format:check && pnpm test && pnpm build && pnpm test:e2e`.
4. Actualice `CHANGELOG.md` y, si cambia el estado del proyecto, `docs/handoff/CURRENT_STATE.md` y `SESSION_LOG.md`.

## Reglas para contenido normativo (obligatorias)

- **No invente** códigos, directivas, reglas de llenado ni requisitos.
- Todo dato nuevo debe citar su fuente con `normaId` registrado en `src/data/normativa/documentos.json` (y sección o página cuando se conozca).
- Si falta la fuente, el dato se registra con estado `pendiente` y **no** se usa como regla activa.
- No mezcle catálogos: CIE-10 (diagnósticos), CPMS (procedimientos) y códigos prestacionales (SIS) son conjuntos distintos.
- Ejemplos: siempre ficticios y rotulados como tales. Nunca datos reales de pacientes.

## Reglas de validación

Cada regla en `src/data/reglas/*.json` debe tener ID único, fuente, estado de revisión y **casos de prueba positivos y negativos**; `pnpm test` los ejecuta todos. Detalle en [docs/architecture/RULE_ENGINE.md](docs/architecture/RULE_ENGINE.md).

## Dependencias

Versiones exactas, solo estables (sin beta/RC). pnpm aplica una antigüedad mínima de publicación (`minimumReleaseAge`); no la desactive. Justifique cada dependencia nueva en el PR.
