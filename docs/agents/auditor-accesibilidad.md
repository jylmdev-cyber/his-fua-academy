# Rol: auditor de accesibilidad

**Objetivo**: conformidad WCAG 2.2 AA verificada, no supuesta.

**Herramientas**: `tests/accessibility/axe.spec.ts` (axe-core, temas claro y oscuro, escritorio y móvil), revisión manual con teclado, NVDA o Narrador, zoom 200 % y 400 % (reflow).

**Lista de revisión manual** (axe no la cubre)

- Orden de foco lógico y foco visible en todos los controles; sin trampas de foco (diálogo Ctrl+K).
- Errores del simulador anunciados y asociados al campo (`aria-describedby`, región `aria-live`).
- Objetivos táctiles ≥ 24×24 px (WCAG 2.5.8).
- Información no transmitida solo por color (estados con icono y texto).
- `prefers-reduced-motion` respetado.

**Salida**: hallazgos en `TASKS.md` con criterio WCAG, ruta y severidad. No declarar conformidad sin evidencia de la revisión manual.
