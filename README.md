# HIS & FUA Academy

Plataforma educativa interactiva para aprender el registro de la **Hoja HIS (MINSA)** y del **FUA (SIS)**: codificación, control de calidad del registro y normativa, con simuladores que solo usan datos ficticios.

> **Herramienta educativa independiente.** No es un aplicativo oficial del MINSA ni del SIS. Una simulación sin hallazgos **no garantiza** la aceptación oficial de un registro. Desarrollado por **JIMDEV**.

## Qué incluye (v0.1.0)

| Módulo                                                                                | Ruta                           | Estado                                                                                   |
| ------------------------------------------------------------------------------------- | ------------------------------ | ---------------------------------------------------------------------------------------- |
| Inicio con indicadores calculados                                                     | `/`                            | Disponible                                                                               |
| Centro HIS y los 22 ítems (una página por ítem)                                       | `/his/`, `/his/items/[slug]/`  | Disponible                                                                               |
| Centro FUA y 17 campos (material de estudio)                                          | `/fua/`, `/fua/campos/[slug]/` | Disponible                                                                               |
| Biblioteca de códigos CIE-10 (15 057) y CPMS (10 815)                                 | `/catalogos/…`                 | Disponible                                                                               |
| Curso de vida 301-306 con asistente por edad                                          | `/curso-de-vida/`              | Disponible (306 pendiente)                                                               |
| Simulador HIS con motor de reglas (43 reglas)                                         | `/simuladores/his/`            | Disponible                                                                               |
| Validador de combinaciones CIE-10 · edad · sexo · código prestacional                 | `/simuladores/combinaciones/`  | Disponible (5 comprobaciones pendientes: sin fuente oficial de edad/sexo por código SIS) |
| Biblioteca normativa con estado de verificación                                       | `/normativa/`                  | Disponible                                                                               |
| Búsqueda global (Ctrl+K), glosario, novedades                                         | —                              | Disponible                                                                               |
| Visores HIS/FUA, simuladores FUA e integrado, laboratorio de auditoría, academia, PWA | —                              | Planificado ([plan](docs/handoff/IMPLEMENTATION_PLAN.md))                                |

Estado detallado: [docs/handoff/CURRENT_STATE.md](docs/handoff/CURRENT_STATE.md).

## Principios

- **Control normativo primero**: ningún código, regla o requisito se inventa. Lo no verificado se publica como _pendiente de verificación normativa_ y las reglas afectadas se suspenden ([RULE_ENGINE.md](docs/architecture/RULE_ENGINE.md)).
- **Privacidad**: sin cuentas, sin analítica ni rastreadores, sin envío de datos de ejercicios. Solo `localStorage` para tema, favoritos y búsquedas recientes, con borrado en `/privacidad/`.
- **Accesibilidad**: objetivo WCAG 2.2 AA; axe-core se ejecuta en 13 rutas en temas claro y oscuro.

## Requisitos

- Node.js 24 LTS (`.nvmrc`; mínimo 22.23.4)
- pnpm 12.29.0 (fijado en `packageManager`; con Corepack: `corepack enable`)

## Uso

```powershell
pnpm install
pnpm dev            # http://localhost:4321/his-fua-academy/
pnpm build          # sitio estático + índice Pagefind en dist/
pnpm preview
```

Calidad:

```powershell
pnpm validate:data  # integridad de catálogos, referencias cruzadas, esquemas y casos de reglas
pnpm check          # astro check (TypeScript estricto)
pnpm lint
pnpm test           # Vitest
pnpm test:e2e       # Playwright + axe (requiere pnpm build)
```

Para usar el navegador ya instalado en lugar de descargar Chromium: `$env:PW_CHANNEL='msedge'; pnpm test:e2e`.

Docker (Windows 11 incluido): [docs/operations/DOCKER.md](docs/operations/DOCKER.md).

## Configuración

| Variable    | Por defecto                       | Uso                                        |
| ----------- | --------------------------------- | ------------------------------------------ |
| `SITE_URL`  | `https://jylmdev-cyber.github.io` | Origen público (canonical, sitemap).       |
| `BASE_PATH` | `/his-fua-academy`                | Subdirectorio; `/` para servir en la raíz. |

## Documentación

- Auditoría inicial: [docs/audit/](docs/audit/AUDIT_CURRENT_SITE.md)
- Arquitectura: [ARCHITECTURE.md](docs/architecture/ARCHITECTURE.md) · [motor de reglas](docs/architecture/RULE_ENGINE.md) · [sistema de diseño](docs/architecture/DESIGN_SYSTEM.md)
- Decisiones: [docs/decisions/](docs/decisions/)
- Continuidad entre agentes: [AGENTS.md](AGENTS.md) · [docs/handoff/](docs/handoff/HANDOFF.md)
- Seguridad: [SECURITY.md](SECURITY.md) · [plan de seguridad](docs/security/SECURITY_PLAN.md)

## Licencia

Código bajo licencia [MIT](LICENSE). Los catálogos CIE-10 y CPMS y los textos normativos pertenecen a sus emisores (MINSA, SIS) y se citan con su fuente.
