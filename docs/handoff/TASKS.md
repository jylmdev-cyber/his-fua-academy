# Tareas

Formato: `[ID] (prioridad, rol) descripción — criterio de aceptación`.

## Abiertas

### Publicación y CI

- [T-001] (P0, QA) Revisar la primera ejecución de CI en https://github.com/jylmdev-cyber/his-fua-academy/actions (repositorio creado y `main` + `v0.1.0` subidos con autorización el 2026-12-11) — CI en verde; artefactos `dist`, `lighthouse` disponibles.
- [T-032] (P2, dependencias) Probar TypeScript 7 cuando `astro check` lo admita de forma estable (hoy rechaza 7.0 y el soporte 7.1+ vía `@astrojs/ts-content-mapper` es experimental); entonces quitar el `ignore` de `typescript` en `.github/dependabot.yml`. Los tipos `@types/node` siguen el Node LTS del proyecto.
- [T-031] (P1, requiere autorización) Activar GitHub Pages (Source: GitHub Actions) y ejecutar el workflow «Desplegar en GitHub Pages».
- [T-002] (P1, QA) Revisar resultados de Lighthouse y corregir hasta ≥ 95 en las 4 categorías — informe adjunto en `docs/`.
- [T-003] (P1, QA) Añadir Gitleaks y CodeQL al CI — jobs en verde.
- [T-004] (P2, QA) Fijar imágenes Docker por digest — `Dockerfile` con `@sha256:`.

### Normativa (curador)

- [T-010] (P0) Obtener el documento técnico HIS MINSA vigente y citar numerales en las 43 reglas — reglas en `verificada` o con motivo documentado.
- [T-011] (P0) Resolver INC-01 (financiador 3-9 vs 7-9) — HIS-ATE-010 deja de estar pendiente o se suspende con motivo.
- [T-012] (P0) Resolver INC-03 (rango de adolescente) — HIS-ATE-029 resuelta.
- [T-013] (P1) Verificar el código 306 en el documento técnico de curso de vida — datos completos con fuente o se mantiene pendiente.
- [T-014] (P1) Confirmar la RJ de aprobación de la DA 001-2025-SIS/GREP.
- [T-017] (P0) Identificar la fuente oficial SIS con edad mínima/máxima y sexo por código prestacional y diagnósticos admitidos por prestación (la DA 002-2024-SIS/GREP V.02, contrastada con el PDF oficial, no contiene esa tabla). Incorporarla en `src/data/sis/` — CMB-PRE-002/003 y CMB-CMB-001 dejan de estar pendientes.
- [T-018] (P1) Buscar una tabla oficial MINSA/SIS de consistencia edad ↔ CIE-10 — CMB-EDA-002 resuelta o documentada como inexistente.
- [T-016] (P2) Completar la tabla de pertenencia étnica con fuente oficial (INC-11).

### Funcionalidad

- [T-020] (P1, interfaz) Visores HIS y FUA (fase 7).
- [T-021] (P1, reglas) Conjunto de reglas `fua` y simulador FUA (fase 11) — solo con fuente de T-015.
- [T-022] (P2, reglas) Simulador integrado y reglas `INT-…` (fase 12).
- [T-023] (P2, reglas) Laboratorio de auditoría con casos ficticios (fase 14).
- [T-024] (P2, interfaz) Academia con Dexie: flashcards con repetición espaciada, evaluaciones, progreso local (fase 15).
- [T-025] (P2, interfaz) `/herramientas/` (calculadora de edad, validador de formato de códigos) y `/favoritos/` (fase 17).
- [T-026] (P2, interfaz) PWA con Workbox, precache versionado y aviso de actualización (fase 18).
- [T-027] (P3, interfaz) Web Worker para el índice de catálogos (TD-N04).

- [T-028] (P2, reglas) Reutilizar la regla de sexo OMS en el simulador HIS (diagnóstico vs. ítem 14) — nueva regla `HIS-DX-007` con casos.

### Accesibilidad

- [T-030] (P1, a11y) Revisión manual con NVDA/Narrador y teclado de simulador, Ctrl+K y catálogos.

## Hechas (sesión 2026-12-11)

- [T-015/T-029] 17 campos FUA contrastados con los Anexos N° 01 y N° 03 de la DA 002-2024-SIS/GREP V.02: todos `verificado` con numeral y página; lo que solo procede del material, lo que la directiva no desarrolla y una inconsistencia interna quedan como notas tipadas (INC-12 resuelta).
  Auditoría fase 0 · proyecto base · datos y esquemas · motor de reglas y 43 reglas · simulador HIS · catálogos · curso de vida · normativa · búsqueda · E2E y axe · Docker · CI/CD · documentación.
