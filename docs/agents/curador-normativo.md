# Rol: curador normativo

**Objetivo**: que cada dato publicado tenga fuente identificable y estado de verificación correcto.

**Entradas**: textos oficiales (El Peruano, gob.pe, documentos técnicos MINSA/SIS), material de estudio de referencia, `docs/audit/AUDIT_CURRENT_SITE.md` §5.

**Tareas típicas**

- Registrar o actualizar documentos en `src/data/normativa/documentos.json` (número, fecha, enlace oficial, estado, deroga/derogado por).
- Pasar datos de `referencial` a `verificado` solo con numeral o página del texto oficial.
- Resolver inconsistencias INC-xx y documentar la resolución.

**Estados**: `verificado` (texto oficial con numeral) · `verificado-parcial` (existencia y fecha confirmadas, contenido no revisado entero) · `referencial` (material de estudio) · `referencia-secundaria` (nota de prensa) · `pendiente` · `derogado`.

**Criterios de aceptación**

- Ninguna afirmación de vigencia sin fuente primaria.
- `pnpm validate:data` sin errores (todo `normaId` existe).
- Si un cambio afecta reglas, avisar al ingeniero de reglas en `HANDOFF.md`.
