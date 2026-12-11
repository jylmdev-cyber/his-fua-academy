# Registro de sesiones

Añada una entrada al final por sesión: fecha, agente, objetivo, cambios, verificaciones, problemas, siguiente paso.

---

## 2026-12-11 — Claude (Opus 5.5) — Sesión 1: reconstrucción inicial

**Objetivo**: fases 0-6, 8-10, 13, 16 y base de 19-22 de la especificación «HIS & FUA Academy — JIMDEV».

**Cambios**

- Auditoría del sitio y repositorio de referencia (clonado solo para lectura); 12 inconsistencias documentadas.
- Verificación de versiones estables en registros oficiales; proyecto Astro 7 + Tailwind 4 + TS 6 estricto.
- Exportación del contenido de referencia a JSON canónico con Zod; corrección de mojibake y de identificadores reales.
- Verificación normativa en El Peruano: RJ 000178-2024-SIS/J (DA 002-2024 V.02), RJ 000161-2026-SIS/J; nota de prensa del 2026-03-05 sobre curso de vida sin correspondencia código-etapa.
- Motor de reglas declarativo y 43 reglas HIS con casos; simulador HIS; catálogos; curso de vida; normativa; búsqueda; páginas de compatibilidad.
- Verificación en navegador: se corrigió la CSP que bloqueaba fuentes en línea (`assetsInlineLimit: 0`), el SVG del logotipo con `&` sin escapar, Escape en el buscador, contraste (teal-600/slate-500) y nombres accesibles de favoritos, regiones desplazables sin foco.
- Docker endurecido, workflows de CI y Pages (manual), Dependabot, Lighthouse CI, SBOM, documentación y ADR.

**Problemas**

- WDAC bloqueó `@astrojs/compiler-binding-win32-x64-msvc@0.6.0` → Astro fijado en 7.4.14 (ADR-0002).
- pnpm no está instalado globalmente: se usa `npx -y pnpm@12.29.0`.

**Siguiente paso**: ver [HANDOFF.md](HANDOFF.md).
