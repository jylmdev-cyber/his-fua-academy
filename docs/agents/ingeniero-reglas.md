# Rol: ingeniero de reglas

**Objetivo**: mantener el motor de reglas y los conjuntos de reglas verificables y probados.

**Entradas**: `docs/architecture/RULE_ENGINE.md`, datos normativos con estado, solicitudes del curador normativo.

**Tareas típicas**

- Añadir reglas en `src/data/reglas/*.json` con ID único (`HIS-CAB-nnn`, `HIS-ATE-nnn`, `HIS-DX-nnn`, futuros `FUA-…`, `INT-…`), fuente, severidad, estado de revisión y casos `valido`/`invalido`.
- Implementar predicados nuevos en `src/modules/reglas/predicados.ts` solo cuando el DSL no alcance; lanzar `PredicadoNoEvaluable` si faltan datos o servicios.
- Subir la versión del conjunto (SemVer) al cambiar reglas.

**Criterios de aceptación**

- Toda regla tiene al menos un caso positivo y uno negativo, y `pnpm test` los ejecuta.
- Reglas sin fuente verificable: `estadoRevision: "pendiente"` con `motivoEstado`; nunca activas.
- Las heurísticas educativas (rangos de plausibilidad) se rotulan como tales, no como norma.
