# Traspaso

**Última sesión**: 2026-12-11 · Claude (Opus 5.5) · versión 0.1.0

## En una frase

La base de la plataforma y el validador de combinaciones están construidos y probados localmente (unitarias, E2E, axe, Docker); falta publicarlos con autorización, ejecutar CI y Lighthouse por primera vez, verificar las reglas contra el documento técnico oficial y construir los módulos restantes.

## Para continuar

1. Lea [CURRENT_STATE.md](CURRENT_STATE.md) (qué funciona y qué no está verificado).
2. Tome una tarea de [TASKS.md](TASKS.md); recomendado: T-001 (revisar el primer CI), T-030 (Pages, requiere autorización), T-020 (visores) o T-025 (herramientas y favoritos).
3. Ejecute la verificación completa antes de cada commit (ver [AGENTS.md](../../AGENTS.md)).

## Advertencias

- No subir Astro por encima de 7.4.14 en esta máquina sin probar la carga del binario nativo (WDAC).
- No activar las reglas `pendiente` ni completar el código 306 sin fuente oficial.
- Remoto: https://github.com/jylmdev-cyber/his-fua-academy (público). No hacer push ni desplegar en Pages sin autorización explícita del responsable.

## Archivos de continuidad

[PROJECT_CONTEXT](PROJECT_CONTEXT.md) · [IMPLEMENTATION_PLAN](IMPLEMENTATION_PLAN.md) · [CURRENT_STATE](CURRENT_STATE.md) · [TASKS](TASKS.md) · [SESSION_LOG](SESSION_LOG.md) · [NEXT_STEPS](NEXT_STEPS.md) · [DECISIONS](DECISIONS.md) · [ROADMAP](ROADMAP.md) · [TRACEABILITY_MATRIX](TRACEABILITY_MATRIX.md) · [ARCHITECTURE](../architecture/ARCHITECTURE.md)
