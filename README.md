# HIS & FUA Academy

<!-- Estado del proyecto -->

[![CI](https://github.com/jylmdev-cyber/his-fua-academy/actions/workflows/ci.yml/badge.svg)](https://github.com/jylmdev-cyber/his-fua-academy/actions/workflows/ci.yml)
[![Versión](https://img.shields.io/badge/versi%C3%B3n-0.1.0-0f766e)](CHANGELOG.md)
[![Licencia: MIT](https://img.shields.io/badge/licencia-MIT-blue)](LICENSE)
[![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-FE5196?logo=conventionalcommits&logoColor=white)](https://www.conventionalcommits.org/es/v1.0.0/)
[![Objetivo WCAG 2.2 AA](https://img.shields.io/badge/objetivo-WCAG%202.2%20AA-1e40af)](#accesibilidad)
[![SBOM CycloneDX](https://img.shields.io/badge/SBOM-CycloneDX-4a4a4a)](sbom/sbom.cdx.json)
[![Sin rastreadores](https://img.shields.io/badge/anal%C3%ADtica-ninguna-334155)](#privacidad-y-seguridad)

<!-- Stack -->

[![Astro](https://img.shields.io/badge/Astro-7.4.14-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3%20estricto-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.3.5-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Zod](https://img.shields.io/badge/Zod-4.6.7-3E67B1?logo=zod&logoColor=white)](https://zod.dev)
[![MiniSearch](https://img.shields.io/badge/MiniSearch-7.2.0-475569)](https://lucaong.github.io/minisearch/)
[![Pagefind](https://img.shields.io/badge/Pagefind-1.6.0-0f172a)](https://pagefind.app)
[![Node.js](https://img.shields.io/badge/Node.js-24%20LTS-5FA04E?logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![pnpm](https://img.shields.io/badge/pnpm-12.29.0-F69220?logo=pnpm&logoColor=white)](https://pnpm.io)

[![Vitest](https://img.shields.io/badge/Vitest-5.1.2-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev)
[![Playwright](https://img.shields.io/badge/Playwright-1.66.0-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev)
[![axe-core](https://img.shields.io/badge/axe--core-4.14.1-663399)](https://github.com/dequelabs/axe-core)
[![ESLint](https://img.shields.io/badge/ESLint-10.17-4B32C3?logo=eslint&logoColor=white)](https://eslint.org)
[![Prettier](https://img.shields.io/badge/Prettier-3.10.2-F7B93E?logo=prettier&logoColor=black)](https://prettier.io)
[![Lighthouse CI](https://img.shields.io/badge/Lighthouse%20CI-0.16.1-F44B21?logo=lighthouse&logoColor=white)](https://github.com/GoogleChrome/lighthouse-ci)
[![Docker](https://img.shields.io/badge/Docker-nginx%20sin%20privilegios-2496ED?logo=docker&logoColor=white)](docs/operations/DOCKER.md)
[![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-CI%2FCD-2088FF?logo=githubactions&logoColor=white)](.github/workflows/)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-sitio%20est%C3%A1tico-222222?logo=githubpages&logoColor=white)](.github/workflows/pages.yml)

Plataforma educativa interactiva para aprender a registrar la **Hoja HIS (MINSA)** y el **Formato Único de Atención — FUA (SIS)** del Perú: codificación CIE-10 y CPMS, control de calidad del registro y normativa vigente, con simuladores que solo usan **datos ficticios**.

> [!IMPORTANT]
> **Herramienta educativa independiente.** No es un aplicativo oficial del MINSA ni del SIS, no emite certificados con validez oficial y una simulación sin hallazgos **no garantiza** la aceptación de un registro. Toda regla indica su fuente y su estado de verificación normativa.

---

## Contenido

- [Funcionalidades](#funcionalidades)
- [Stack tecnológico](#stack-tecnológico)
- [Arquitectura](#arquitectura)
- [Motor de reglas y control normativo](#motor-de-reglas-y-control-normativo)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Requisitos](#requisitos)
- [Instalación y uso](#instalación-y-uso)
- [Scripts](#scripts)
- [Calidad y pruebas](#calidad-y-pruebas)
- [Docker](#docker)
- [CI/CD y despliegue](#cicd-y-despliegue)
- [Configuración](#configuración)
- [Privacidad y seguridad](#privacidad-y-seguridad)
- [Accesibilidad](#accesibilidad)
- [Documentación](#documentación)
- [Contribuir](#contribuir)
- [Autoría y licencia](#autoría-y-licencia)

---

## Funcionalidades

| Módulo                                                                                   | Ruta                                    | Estado                                                       |
| ---------------------------------------------------------------------------------------- | --------------------------------------- | ------------------------------------------------------------ |
| Inicio con indicadores calculados desde los datos                                        | `/`                                     | ✅ Disponible                                                |
| Centro HIS: los 22 ítems de la hoja, una página permanente por ítem                      | `/his/`, `/his/items/[slug]/`           | ✅ Disponible                                                |
| Centro FUA: 17 campos verificados con los Anexos 01 y 03 de la DA 002-2024-SIS/GREP V.02 | `/fua/`, `/fua/campos/[slug]/`          | ✅ Disponible                                                |
| Biblioteca CIE-10 MINSA (15 057 códigos) y CPMS (10 815)                                 | `/catalogos/cie10/`, `/catalogos/cpms/` | ✅ Búsqueda sin tildes, filtros, copia, CSV, favoritos       |
| Curso de vida 301-306 con asistente por edad exacta                                      | `/curso-de-vida/`                       | ✅ Disponible (306 pendiente de verificación)                |
| Simulador HIS: varias atenciones y diagnósticos, validación en tiempo real               | `/simuladores/his/`                     | ✅ 43 reglas declarativas                                    |
| Validador de combinaciones CIE-10 · edad · sexo · código prestacional SIS                | `/simuladores/combinaciones/`           | ✅ 14 reglas (4 verificadas, 5 pendientes de fuente)         |
| Biblioteca normativa con estado de verificación y SHA-256 de cada fuente                 | `/normativa/`                           | ✅ Disponible                                                |
| Búsqueda global (<kbd>Ctrl</kbd>+<kbd>K</kbd>), glosario y novedades                     | `/glosario/`, `/novedades/`             | ✅ MiniSearch + Pagefind                                     |
| Privacidad: borrado de todos los datos locales                                           | `/privacidad/`                          | ✅ Disponible                                                |
| Visores HIS/FUA, simuladores FUA e integrado, laboratorio, academia, PWA                 | —                                       | 🗓️ Planificado ([plan](docs/handoff/IMPLEMENTATION_PLAN.md)) |

Estado detallado y lo que aún no está verificado: [docs/handoff/CURRENT_STATE.md](docs/handoff/CURRENT_STATE.md).

### Validador de combinaciones (antes de registrar)

Comprueba si diagnóstico CIE-10, edad, sexo y código prestacional son consistentes entre sí y devuelve un veredicto **Corrija / Revise / Sin observaciones en las reglas disponibles**, con la fuente de cada hallazgo:

- **Sexo ↔ diagnóstico**: lista de la OMS (CIE-10, Volumen 2, 6.ª ed. 2019, Anexo 7.8: 791 categorías femeninas y 128 masculinas), como advertencia.
- **Edad ↔ código prestacional**: CRED 001 (0-04 años), 118 (05-09) y 119 (10-12) según la Directiva N° 002-2024-SIS/GREP V.02, Anexo N° 03, p. 31; curso de vida 301-305 según el material de estudio.
- **Código CIE-10**: formato (detecta un CPMS o prestacional en esa casilla), existencia y cese de uso en el catálogo MINSA.
- **Pendientes declarados**: código 306, edad y sexo permitidos de otros códigos, edad ↔ diagnóstico y diagnósticos por prestación. Se muestran como «no realizadas», nunca como error.

---

## Stack tecnológico

| Capa                 | Tecnología                                                      | Versión                  | Uso en el proyecto                                                                                                   |
| -------------------- | --------------------------------------------------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| Framework            | [Astro](https://astro.build)                                    | 7.4.14 (fijada)          | Sitio estático multipágina; scripts de cliente solo donde hay interacción                                            |
| Lenguaje             | [TypeScript](https://www.typescriptlang.org)                    | 6.0.3                    | Modo estricto en todo el código y las pruebas                                                                        |
| Estilos              | [Tailwind CSS](https://tailwindcss.com) + `@tailwindcss/vite`   | 4.3.5                    | Sistema de diseño propio con tokens, modo claro/oscuro y utilidades `@utility`                                       |
| Validación de datos  | [Zod](https://zod.dev)                                          | 4.6.7                    | Esquemas de catálogos, normas, reglas y casos; se validan en build y en pruebas                                      |
| Búsqueda en cliente  | [MiniSearch](https://lucaong.github.io/minisearch/)             | 7.2.0                    | Biblioteca de códigos y paleta <kbd>Ctrl</kbd>+<kbd>K</kbd>, sin servidor                                            |
| Búsqueda estática    | [Pagefind](https://pagefind.app)                                | 1.6.0                    | Índice de texto completo generado tras el build                                                                      |
| Tipografías          | Inter, Manrope, JetBrains Mono (`@fontsource-variable`)         | 5.3                      | Servidas localmente (sin CDN), compatibles con la CSP                                                                |
| Iconos               | [Lucide](https://lucide.dev) (`lucide-static`)                  | 1.90.0                   | SVG en línea                                                                                                         |
| SEO                  | `@astrojs/sitemap`                                              | 3.7.8                    | Sitemap, canonical y Open Graph                                                                                      |
| Pruebas unitarias    | [Vitest](https://vitest.dev)                                    | 5.1.2                    | Datos, esquemas, motor de reglas, curso de vida, validador de combinaciones                                          |
| Pruebas E2E          | [Playwright](https://playwright.dev)                            | 1.66.0                   | Flujos de usuario en escritorio y móvil                                                                              |
| Accesibilidad        | [@axe-core/playwright](https://github.com/dequelabs/axe-core)   | 4.14.1                   | 15 rutas × tema claro/oscuro × escritorio/móvil                                                                      |
| Calidad de código    | ESLint + `typescript-eslint` + `eslint-plugin-astro` + jsx-a11y | 10.17 / 8.75 / 3.2.3     | Reglas de TypeScript, Astro y accesibilidad                                                                          |
| Formato              | Prettier + `prettier-plugin-astro`                              | 3.10.2 / 1.1.2           | Formato único verificado en CI                                                                                       |
| Rendimiento          | [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)  | 0.16.1                   | Auditoría automática en CI (sin puntuaciones publicadas hasta medirlas)                                              |
| Runtime              | [Node.js](https://nodejs.org) LTS                               | 24 (`.nvmrc`)            | Mínimo 22.23.4                                                                                                       |
| Paquetes             | [pnpm](https://pnpm.io)                                         | 12.29.0                  | Fijado en `packageManager`; lockfile congelado en CI                                                                 |
| Contenedores         | Docker (Node 24 Alpine → `nginx-unprivileged`)                  | —                        | Imagen de ~99 MB, usuario 101, solo lectura, cabeceras de seguridad                                                  |
| CI/CD                | GitHub Actions + GitHub Pages                                   | acciones fijadas por SHA | Calidad, E2E, Lighthouse, auditoría de dependencias, SBOM y despliegue manual                                        |
| Cadena de suministro | Dependabot (enfriamiento de 7 días) + SBOM CycloneDX            | —                        | Versiones exactas y dependencias revisadas ([ADR-0002](docs/decisions/ADR-0002-versiones-y-cadena-de-suministro.md)) |

> [!NOTE]
> Astro está fijado en 7.4.14 y `@astrojs/vite-plugin-astro` en 0.1.4 por compatibilidad con Windows Application Control. Detalle en [ADR-0002](docs/decisions/ADR-0002-versiones-y-cadena-de-suministro.md).

---

## Arquitectura

```mermaid
flowchart LR
  subgraph Datos["src/data (JSON versionado)"]
    N[Biblioteca normativa<br/>estado + SHA-256]
    C[Catálogos CIE-10 / CPMS<br/>y lista OMS de sexo]
    R[Reglas declarativas<br/>HIS y combinaciones]
    S[Códigos prestacionales<br/>curso de vida y SIS]
  end
  Z{{Esquemas Zod}}
  Datos --> Z
  Z --> B[astro build<br/>páginas estáticas]
  Z --> M[Motor de reglas<br/>src/modules/reglas]
  M --> UI[Simuladores en el navegador<br/>sin envío de datos]
  B --> P[Pagefind]
  B --> D[(dist/)]
  P --> D
  D --> GH[GitHub Pages]
  D --> DK[Docker + nginx]
```

- **Sitio 100 % estático**: sin backend, sin cuentas y sin base de datos. Todo cálculo ocurre en el navegador.
- **Datos como fuente de verdad**: catálogos, normas y reglas son JSON validados con Zod; el mismo esquema se usa en el build, en el cliente y en las pruebas ([ADR-0004](docs/decisions/ADR-0004-datos-json-zod.md)).
- **CSP estricta** por `<meta>` con hashes, sin `unsafe-inline` y con fuentes locales.
- Detalle: [ARCHITECTURE.md](docs/architecture/ARCHITECTURE.md) · [DESIGN_SYSTEM.md](docs/architecture/DESIGN_SYSTEM.md).

---

## Motor de reglas y control normativo

Cada regla es un objeto de datos (sin `eval`) con ID estable, campo, condición `aplicaSi`, validación, severidad, mensaje, recomendación, **fuente citada** y **casos de prueba positivos y negativos**.

| Estado de revisión | Significado                                                 | Efecto en el simulador                      |
| ------------------ | ----------------------------------------------------------- | ------------------------------------------- |
| `verificada`       | Contrastada con el texto oficial (sección y página citadas) | Se aplica                                   |
| `referencial`      | Proviene de material de estudio aún no contrastado          | Se aplica, señalada como referencial        |
| `pendiente`        | Sin fuente oficial identificada o con inconsistencias       | **No se aplica**; se informa como pendiente |
| `suspendida`       | Retirada por cambio normativo o error de la fuente          | No se aplica                                |

Principios:

- Ningún código, directiva o requisito se inventa; lo que no tiene fuente queda `pendiente`.
- Nunca se mezclan catálogos: CIE-10, CPMS y códigos prestacionales tienen validaciones propias.
- Los ejemplos son sintéticos y se presentan como tales.

Más información: [RULE_ENGINE.md](docs/architecture/RULE_ENGINE.md) · [ADR-0005](docs/decisions/ADR-0005-estados-de-revision-de-reglas.md).

---

## Estructura del repositorio

```text
.
├── .github/              # Workflows (CI, Pages) y Dependabot
├── docker/               # nginx con cabeceras de seguridad
├── docs/
│   ├── agents/           # Roles para trabajo con varios agentes
│   ├── architecture/     # Arquitectura, motor de reglas, sistema de diseño
│   ├── audit/            # Auditoría del sitio de referencia, brechas y deuda técnica
│   ├── decisions/        # ADR-0001 … ADR-0005
│   ├── handoff/          # Estado actual, tareas, bitácora, trazabilidad
│   ├── operations/       # Docker
│   └── security/         # Plan de seguridad
├── public/data/          # Catálogos CIE-10 y CPMS (JSON) y metadatos con SHA-256
├── sbom/                 # SBOM CycloneDX de dependencias de producción
├── scripts/              # validate-data.mjs, sync-catalogos.mjs
├── src/
│   ├── components/       # UI: layout, tablas, badges de estado, fuentes
│   ├── data/             # Normativa, reglas, HIS, FUA, curso de vida, SIS, glosario
│   ├── layouts/          # Base con CSP, tema y navegación accesible
│   ├── lib/              # Carga y validación de datos, navegación, utilidades
│   ├── modules/          # Lógica pura: reglas, his, catalogos, curso-vida, combinaciones
│   ├── pages/            # Rutas del sitio
│   ├── schemas/          # Esquemas Zod
│   └── styles/           # Tailwind y tokens
├── tests/
│   ├── unit/             # Vitest
│   ├── e2e/              # Playwright
│   └── accessibility/    # axe-core
├── AGENTS.md             # Instrucciones canónicas para agentes de IA
├── Dockerfile, compose.yml
└── astro.config.mjs, playwright.config.ts, vitest.config.ts, lighthouserc.json
```

---

## Requisitos

- **Node.js 24 LTS** (ver `.nvmrc`; mínimo 22.23.4)
- **pnpm 12.29.0** (`corepack enable` lo activa a partir de `packageManager`)
- Opcional: **Docker** para la imagen de producción; **Microsoft Edge** o Chromium para las pruebas E2E

---

## Instalación y uso

```powershell
git clone https://github.com/jylmdev-cyber/his-fua-academy.git
cd his-fua-academy
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Abra <http://localhost:4321/his-fua-academy/>.

Build de producción y vista previa:

```powershell
pnpm build
pnpm preview
```

---

## Scripts

| Script                              | Qué hace                                                                            |
| ----------------------------------- | ----------------------------------------------------------------------------------- |
| `pnpm dev`                          | Servidor de desarrollo de Astro                                                     |
| `pnpm build`                        | Sitio estático en `dist/` + índice Pagefind                                         |
| `pnpm preview`                      | Sirve `dist/` localmente                                                            |
| `pnpm validate:data`                | SHA-256 de catálogos, referencias cruzadas a normas, esquemas y casos de cada regla |
| `pnpm check`                        | `astro check` (TypeScript estricto)                                                 |
| `pnpm lint`                         | ESLint (TypeScript, Astro, accesibilidad)                                           |
| `pnpm format` / `pnpm format:check` | Prettier                                                                            |
| `pnpm test`                         | Pruebas unitarias con Vitest                                                        |
| `pnpm test:e2e`                     | Playwright + axe sobre el build (ejecute antes `pnpm build`)                        |
| `pnpm sync:catalogos`               | Regenera los catálogos públicos y sus metadatos                                     |
| `pnpm sbom:generate`                | SBOM CycloneDX de dependencias de producción                                        |

---

## Calidad y pruebas

Verificación completa antes de cada commit:

```powershell
pnpm validate:data; pnpm check; pnpm lint; pnpm format:check; pnpm test; pnpm build; pnpm test:e2e
```

Para usar el navegador ya instalado en lugar de descargar Chromium:

```powershell
$env:PW_CHANNEL='msedge'; pnpm test:e2e
```

Resultado de la última verificación local (2026-12-11):

| Verificación                                         | Resultado                      |
| ---------------------------------------------------- | ------------------------------ |
| `validate:data` (catálogos, referencias, reglas)     | ✔ 191 pruebas                  |
| `astro check`                                        | 0 errores, 0 advertencias      |
| ESLint / Prettier                                    | Sin hallazgos                  |
| Vitest                                               | 207/207                        |
| Build                                                | 60 páginas; Pagefind indexa 57 |
| Playwright E2E + axe (15 rutas, claro/oscuro, móvil) | 84/84                          |

> [!NOTE]
> Lighthouse aún no se ha medido: no se publican puntuaciones sin evidencia.

---

## Docker

```powershell
docker compose up --build web
```

Sirve el sitio en <http://127.0.0.1:8080/> con nginx sin privilegios (usuario 101), sistema de archivos de solo lectura, `cap_drop: ALL` y cabeceras de seguridad. Guía completa, incluido Windows 11: [docs/operations/DOCKER.md](docs/operations/DOCKER.md).

---

## CI/CD y despliegue

| Workflow                                   | Disparador                        | Trabajos                                                                                              |
| ------------------------------------------ | --------------------------------- | ----------------------------------------------------------------------------------------------------- |
| [`ci.yml`](.github/workflows/ci.yml)       | `push` y `pull_request`           | Datos, tipos, lint y pruebas · E2E y accesibilidad · Lighthouse CI · auditoría de dependencias y SBOM |
| [`pages.yml`](.github/workflows/pages.yml) | Solo manual (`workflow_dispatch`) | Build con la ruta base de Pages y despliegue                                                          |

- Todas las acciones están fijadas por SHA de commit y con permisos mínimos.
- El despliegue es **manual** a propósito: cada publicación es una decisión explícita del responsable.
- Para activarlo: _Settings → Pages → Source: GitHub Actions_ y ejecutar **Desplegar en GitHub Pages** desde la pestaña _Actions_.

---

## Configuración

| Variable    | Por defecto                       | Uso                                             |
| ----------- | --------------------------------- | ----------------------------------------------- |
| `SITE_URL`  | `https://jylmdev-cyber.github.io` | Origen público (canonical, sitemap, Open Graph) |
| `BASE_PATH` | `/his-fua-academy`                | Subdirectorio; `/` para servir en la raíz       |

No se requieren claves, tokens ni variables secretas.

---

## Privacidad y seguridad

- **Solo datos ficticios.** No ingrese datos reales de pacientes: nada se envía a servidores externos y los simuladores no guardan los ejercicios.
- **Sin analítica, cookies de terceros ni rastreadores.** `localStorage` solo guarda tema, favoritos y búsquedas recientes, y se borra desde `/privacidad/`.
- **Endurecimiento**: CSP con hashes, fuentes locales, `nginx-unprivileged`, cabeceras de seguridad, acciones de CI fijadas por SHA, Dependabot con enfriamiento, `pnpm audit` y SBOM.
- Reporte de vulnerabilidades: [SECURITY.md](SECURITY.md) · plan: [SECURITY_PLAN.md](docs/security/SECURITY_PLAN.md).

---

## Accesibilidad

Objetivo **WCAG 2.2 AA**: navegación por teclado, foco visible, enlace para saltar al contenido, contraste verificado en ambos temas, errores asociados a cada campo (`aria-describedby`, `aria-invalid`), regiones desplazables enfocables y tamaño mínimo de objetivos. axe-core se ejecuta en CI; la revisión manual con lector de pantalla está pendiente.

---

## Documentación

| Tema                 | Documento                                                                                                                                                             |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Auditoría inicial    | [AUDIT_CURRENT_SITE.md](docs/audit/AUDIT_CURRENT_SITE.md) · [brechas](docs/audit/FUNCTIONAL_GAP_ANALYSIS.md) · [deuda técnica](docs/audit/TECHNICAL_DEBT.md)          |
| Arquitectura         | [ARCHITECTURE.md](docs/architecture/ARCHITECTURE.md) · [RULE_ENGINE.md](docs/architecture/RULE_ENGINE.md) · [DESIGN_SYSTEM.md](docs/architecture/DESIGN_SYSTEM.md)    |
| Decisiones           | [docs/decisions/](docs/decisions/)                                                                                                                                    |
| Estado y continuidad | [CURRENT_STATE.md](docs/handoff/CURRENT_STATE.md) · [TASKS.md](docs/handoff/TASKS.md) · [HANDOFF.md](docs/handoff/HANDOFF.md) · [ROADMAP.md](docs/handoff/ROADMAP.md) |
| Trazabilidad         | [TRACEABILITY_MATRIX.md](docs/handoff/TRACEABILITY_MATRIX.md)                                                                                                         |
| Agentes de IA        | [AGENTS.md](AGENTS.md) · [docs/agents/](docs/agents/README.md)                                                                                                        |
| Cambios              | [CHANGELOG.md](CHANGELOG.md)                                                                                                                                          |

---

## Contribuir

1. Cree una rama desde `main` (`feat/…`, `fix/…`, `docs/…`).
2. Use [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/) en español, con commits pequeños.
3. Ejecute la verificación completa y actualice `docs/handoff/` y `CHANGELOG.md`.
4. Toda regla nueva necesita fuente citada y casos de prueba; sin fuente oficial, queda `pendiente`.

Guía completa: [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Autoría y licencia

Desarrollado por **jimdev** · <jylmdev@gmail.com>

Código bajo licencia [MIT](LICENSE). Los catálogos CIE-10 y CPMS, la lista de la OMS y los textos normativos pertenecen a sus emisores (MINSA, SIS, OMS) y se citan con su fuente. Los PDF oficiales usados para verificar no se versionan: se registran por su huella SHA-256 en la [biblioteca normativa](src/data/normativa/documentos.json).
