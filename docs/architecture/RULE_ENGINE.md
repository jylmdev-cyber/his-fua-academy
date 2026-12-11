# Motor de reglas

Módulo M11. Código en `src/modules/reglas/`; reglas en `src/data/reglas/*.json`. El motor **no contiene conocimiento normativo**: solo interpreta reglas declarativas.

## Anatomía de una regla

| Propiedad                        | Descripción                                                                                                      |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `id`                             | Único. `HIS-CAB-nnn` (cabecera), `HIS-ATE-nnn` (atención), `HIS-DX-nnn` (diagnóstico). Futuro: `FUA-…`, `INT-…`. |
| `version`, `modulo`, `tipo`      | Versión de la regla, módulo (`his`, …) y tipo (`validacion`, `aviso`, `informacion`).                            |
| `ambito`                         | `cabecera` \| `atencion` \| `diagnostico`: se evalúa una vez por hoja, por atención o por diagnóstico.           |
| `campo`, `itemRef`               | Campo al que se asocia el hallazgo (para «Ir al campo») e ítem del formato.                                      |
| `aplicaSi`                       | Condición opcional de aplicabilidad. Si no se cumple, la regla no produce resultado.                             |
| `valida`                         | Condición que debe cumplirse.                                                                                    |
| `requiere`                       | Campos necesarios; si faltan → `no-evaluable`.                                                                   |
| `severidad`                      | `critico` \| `advertencia` \| `informacion`.                                                                     |
| `mensaje`, `recomendacion`       | Texto del hallazgo y de la corrección.                                                                           |
| `fuente`                         | `{ normaId, seccion?, pagina? }`; `normaId` debe existir en la biblioteca normativa.                             |
| `estadoRevision`, `motivoEstado` | Ver abajo. `motivoEstado` es obligatorio si el estado es `pendiente` o `suspendida`.                             |
| `vigenteDesde`                   | Fecha de vigencia verificada o `null`.                                                                           |
| `casos`                          | `{ positivos: [...], negativos: [...] }` parciales que se fusionan sobre un registro base válido.                |

## Lenguaje de condiciones (sin `eval`)

`todas`, `alguna`, `no`, `{campo, presente}`, `{campo, igual}`, `{campo, en}`, `{campo, patron}` (regex validada al cargar), `{campo, decimalesMax}`, `{campo, enteroNoNegativo}`, `{predicado}`.

Predicados registrados (`predicados.ts`): `fechaAtencionExiste`, `codigoFormatoValido`, `codigoExisteEnCatalogo`, `codigoNoCesado`. Un predicado que no puede decidir (p. ej. catálogo aún no cargado) lanza `PredicadoNoEvaluable` y el resultado es `no-evaluable`, nunca un falso error.

## Estados de revisión y resultados

| `estadoRevision` | Efecto en el motor                                                      |
| ---------------- | ----------------------------------------------------------------------- |
| `verificada`     | Se evalúa normalmente.                                                  |
| `referencial`    | Se evalúa; la interfaz muestra que la fuente es el material de estudio. |
| `pendiente`      | **No se activa.** Si aplica, devuelve `pendiente` con `motivoEstado`.   |
| `suspendida`     | No se evalúa ni se muestra.                                             |

Resultados: `correcto`, `error` (severidad crítica), `advertencia`, `informacion`, `pendiente` (de verificación normativa), `no-evaluable`.

## Conjunto HIS v1.0.0 (2026-12-11)

43 reglas: 33 críticas, 9 advertencias, 1 informativa. **41 `referencial`, 2 `pendiente`, 0 `verificada`.** Ninguna regla está aún contrastada con numeral del documento técnico oficial (pendiente en [TASKS.md](../handoff/TASKS.md)).

Pendientes:

- `HIS-ATE-010` — códigos de financiador que requieren convenio: el material dice «3 a 9» y «7, 8 y 9» (INC-01).
- `HIS-ATE-029` — fecha de Hb en adolescentes: rango de «adolescente» no definido de forma consistente (INC-03).

## Pruebas

`tests/unit/reglas.test.ts` valida el conjunto con Zod y ejecuta **cada** caso positivo (debe dar `correcto`, o `pendiente` si la regla lo está) y negativo (debe dar su severidad), con un catálogo simulado.

## Añadir una regla

1. Confirmar la fuente con el curador normativo; registrar el documento si no existe.
2. Añadir la regla al JSON con casos positivos y negativos.
3. Si hace falta un predicado nuevo, implementarlo puro y con prueba propia.
4. Subir `version` del conjunto; `pnpm validate:data && pnpm test`.
