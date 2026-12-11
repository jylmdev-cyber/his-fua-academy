# AGENTS.md — instrucciones para agentes de IA

Archivo canónico para cualquier agente (Claude, Gemini, Codex, etc.). `CLAUDE.md` y `GEMINI.md` remiten aquí.

## Antes de empezar

1. Lea [docs/handoff/HANDOFF.md](docs/handoff/HANDOFF.md) (estado y siguiente paso) y [docs/handoff/CURRENT_STATE.md](docs/handoff/CURRENT_STATE.md).
2. Revise [docs/handoff/TASKS.md](docs/handoff/TASKS.md) y elija una tarea; no reabra decisiones de [DECISIONS.md](docs/handoff/DECISIONS.md) sin un ADR nuevo.
3. Al terminar: actualice `CURRENT_STATE.md`, `TASKS.md`, `SESSION_LOG.md` (entrada nueva al final), `HANDOFF.md` y `CHANGELOG.md`.

## Reglas no negociables

1. **Control normativo** (prioridad máxima): no invente códigos, directivas, reglas de llenado, rangos ni requisitos; no asuma vigencia; no mezcle CIE-10, CPMS y códigos prestacionales; no presente ejemplos sintéticos como reales. Si falta información: marque `pendiente`, documente la fuente necesaria, suspenda la regla afectada y continúe con lo demás.
2. **Datos ficticios** en ejemplos, pruebas, capturas y documentación. Nunca datos de pacientes reales, DNI reales, firmas ni huellas.
3. **Privacidad**: nada de analítica, rastreadores, CDNs de terceros ni envío de datos de ejercicios. Solo `localStorage` con prefijo `hfa-` (borrable en `/privacidad/`).
4. **No es oficial**: no presentar la plataforma como aplicativo del MINSA o SIS ni emitir certificados que aparenten acreditación.
5. **Sin placeholders**: no agregar botones sin acción ni datos simulados presentados como oficiales. Lo no implementado se declara como planificado.
6. **Git**: identidad local `jimdev <jylmdev@gmail.com>`, Conventional Commits, commits pequeños. **No** hacer push ni publicar sin autorización explícita del responsable.
7. **Secretos**: nunca claves, tokens ni credenciales en el repositorio.

## Mapa del código

| Ruta                                             | Contenido                                                                        |
| ------------------------------------------------ | -------------------------------------------------------------------------------- |
| `src/data/`                                      | Datos canónicos JSON (fuente de verdad).                                         |
| `src/schemas/index.ts`                           | Esquemas Zod de todos los datos.                                                 |
| `src/modules/reglas/`                            | Motor de reglas declarativo (tipos, contexto, motor, predicados).                |
| `src/modules/his/`                               | Modelo de la Hoja HIS y adaptador al motor.                                      |
| `src/modules/catalogos/`, `curso-vida/`          | Lógica pura de catálogos y asistente de edad.                                    |
| `src/lib/`                                       | Utilidades (URLs con base, carga de datos validada, estadísticas, navegación).   |
| `src/components/`, `src/layouts/`, `src/pages/`  | Interfaz Astro.                                                                  |
| `public/data/`                                   | Catálogos CIE-10/CPMS (generados por `pnpm sync:catalogos`; no editar a mano).   |
| `tests/unit`, `tests/e2e`, `tests/accessibility` | Vitest, Playwright, axe.                                                         |
| `docs/`                                          | Auditoría, arquitectura, ADR, seguridad, operaciones, handoff, roles de agentes. |

## Comandos

Con pnpm 12.29.0 (`corepack enable`, o `npx -y pnpm@12.29.0 <comando>` si pnpm no está instalado):

```
pnpm validate:data && pnpm check && pnpm lint && pnpm test && pnpm build && pnpm test:e2e
```

`PW_CHANNEL=msedge` permite ejecutar Playwright con el Edge instalado.

## Particularidades del entorno conocidas

- **Windows Application Control** bloqueó el binario nativo `@astrojs/compiler-binding-win32-x64-msvc@0.6.0`. Por eso Astro está fijado en 7.4.14 y `@astrojs/vite-plugin-astro` en 0.1.4 (override en `pnpm-workspace.yaml`). No intente eludir el control; ver [ADR-0002](docs/decisions/ADR-0002-versiones-y-cadena-de-suministro.md).
- Tailwind 4: las clases reutilizadas con `@apply` se declaran con `@utility` en `src/styles/global.css`.
- CSP por `<meta>`: no use estilos ni scripts en línea fuera de los que Astro procesa; no agregue recursos externos.

## Roles de agentes

Definiciones en [docs/agents/](docs/agents/README.md): curador normativo, ingeniero de reglas, desarrollador de interfaz, auditor de accesibilidad y QA/seguridad.
