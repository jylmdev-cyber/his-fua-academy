# ADR-0005 — Estados de revisión normativa de las reglas

- **Estado**: aceptada
- **Fecha**: 2026-12-11

## Contexto

El sitio de referencia mezclaba reglas del material de estudio, reglas sin fuente (rangos de plausibilidad) y datos contradictorios (INC-01, INC-03, INC-07, INC-08). La especificación (§26) prohíbe inventar reglas y exige suspender las afectadas por falta de información.

## Decisión

Cada regla tiene `estadoRevision` ∈ {`verificada`, `referencial`, `pendiente`, `suspendida`} y `fuente.normaId`. Las reglas `pendiente` nunca se activan: si aplican, el motor devuelve «pendiente de verificación normativa» con el motivo. Las `suspendida` no se evalúan. Un predicado sin datos suficientes devuelve `no-evaluable` en lugar de un error.

## Consecuencias

- (+) El usuario ve qué hallazgos tienen respaldo y cuál es su nivel.
- (+) Resolver una inconsistencia es un cambio de datos (estado + fuente), no de código.
- (−) Hoy ninguna regla es `verificada`: requiere el documento técnico HIS oficial con numerales (tarea abierta).
