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

---

## 2026-12-11 — Claude (Opus 5.5) — Sesión 1b: validador de combinaciones

**Objetivo**: simulador que valide combinaciones de CIE-10, edad, sexo y código prestacional SIS antes de registrar.

**Fuentes**

- El catálogo CIE-10 MINSA no trae restricciones de sexo ni edad.
- OMS CIE-10 Vol. 2, 6.ª ed. 2019 (PDF oficial, texto extraído con pdftotext): 4.3.8 y Anexo 7.8, listas completas de sexo (791 F, 128 M; conteo cotejado fila a fila). La OMS la define como control de consistencia, no como prohibición → severidad advertencia. Sin lista de edad.
- DA 002-2024-SIS/GREP V.02: gob.pe bloquea la descarga automatizada (403/418); el usuario descargó el PDF y la R.J. 000178-2024-SIS/J en `fuentes/` (fuera de Git). Texto contrastado: **no** contiene una tabla de edad/sexo por código prestacional (anexos 1-5: formatos FUA, criterios, flujograma; p. 10). Sí fija el grupo de edad de los CRED 001, 118 y 119 (p. 31) y hace obligatorios el sexo (p. 21) y el código de prestación (p. 26) → CMB-EDA-003 nueva y CMB-DAT-001/003 verificadas. El 002 se excluye por redacción ambigua.

**Cambios**: datos `cie10-sexo-oms.json`, norma `oms-cie10-vol2-2019`, predicados y servicios nuevos, conjunto `combinaciones` v1.0.0, página `/simuladores/combinaciones/`, pruebas unitarias, E2E y axe, documentación.

**Siguiente paso**: T-017 (fuente oficial de edad/sexo por código SIS), T-029 (contrastar campos FUA con el Anexo N° 03) y T-028 (regla de sexo en el simulador HIS).

**Publicación (2026-12-11)**: README detallado con badges; rama `feat/validador-combinaciones` fusionada en `main`; Gitleaks sin hallazgos; con autorización del responsable se creó el repositorio público https://github.com/jylmdev-cyber/his-fua-academy y se subieron `main` y `v0.1.0`. Primera ejecución de CI en cola.

---

## 2026-12-11 — Claude (Opus 5.5) — Sesión 1c: campos FUA contra el Anexo N° 03 (T-029)

- Fuente: PDF oficial local (`fuentes/`, SHA-256 en la biblioteca normativa); texto extraído con pdftotext. No se pudo renderizar el formato como imagen (sin poppler ni permiso para instalar PyMuPDF): la disposición de casillas ambiguas (Destino, Sub componente) se cita por rótulos, sin inferir agrupaciones.
- Los 17 campos quedan `verificado` con numeral y página; nuevo esquema `NotaCampo` (referencial / sin-criterio / inconsistencia) y refinamiento que exige sección y página en campos verificados.
- Hallazgos: el Anexo N° 03 no desarrolla Destino, Se refiere/contrarrefiere, Sub componente ni Atención directa; en 1.2 e) pide marcar «REFERIDO» en un campo cuyas opciones son Ambulatoria/Referencia/Emergencia.
- Verificación: validate:data 191, Vitest 207, Playwright + axe 84 (nueva ruta `fua/campos/04-atencion/`).

**Dependabot (2026-12-11)**: PR #2 (TypeScript 7.0.2) falla en CI porque `astro check` no admite TypeScript 7.0; PR #1 (@types/node 26) pasa, pero no corresponde a Node 24 LTS. Ambos se cierran con comentario y `.github/dependabot.yml` ignora los saltos mayores de esos dos paquetes (T-032).
