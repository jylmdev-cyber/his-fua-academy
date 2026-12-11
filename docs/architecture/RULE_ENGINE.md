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

## Conjunto «combinaciones» v1.1.0 (2026-12-11)

Validador previo al registro (`/simuladores/combinaciones/`, `src/modules/combinaciones/validador.ts`). Un solo ámbito `atencion` con los campos `sexo`, `fechaNacimiento`, `fechaAtencion`, `cie`, `prestacional` y el derivado `edadAnios` (años cumplidos).

14 reglas: 4 `verificada`, 5 `referencial`, 5 `pendiente`.

| Regla                                      | Qué comprueba                                                                   | Estado         | Fuente                                                                                                                                                                               |
| ------------------------------------------ | ------------------------------------------------------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| CMB-DAT-001                                | Sexo F/M                                                                        | **verificada** | DA 002-2024-SIS/GREP V.02, Anexo N° 03, 1.3 e), p. 21                                                                                                                                |
| CMB-DAT-002                                | Edad calculable                                                                 | referencial    | Material de estudio                                                                                                                                                                  |
| CMB-DAT-003                                | Código de prestación presente (obligatorio)                                     | **verificada** | DA 002-2024 V.02, Anexo N° 03, 1.4 c), p. 26                                                                                                                                         |
| CMB-DX-001                                 | Formato CIE-10 (rechaza CPMS o prestacional en esa casilla)                     | referencial    | Material, ítem 22                                                                                                                                                                    |
| CMB-DX-002/003                             | Existencia y cese de uso en el catálogo CIE-10 MINSA                            | referencial    | R.M. 447-2024-MINSA                                                                                                                                                                  |
| CMB-SEX-001                                | Sexo ↔ categorías CIE-10 limitadas a, o más probables en, un sexo (advertencia) | **verificada** | OMS CIE-10 Vol. 2, 2019, 4.3.8 y Anexo 7.8, pp. 155 y 259-264                                                                                                                        |
| CMB-EDA-001                                | Edad dentro del rango de 301-305                                                | referencial    | Rangos del material de estudio                                                                                                                                                       |
| CMB-EDA-003                                | Edad ↔ CRED 001 (0-04), 118 (05-09), 119 (10-12) (advertencia)                  | **verificada** | DA 002-2024 V.02, Anexo N° 03, 1.5 e), p. 31                                                                                                                                         |
| CMB-PRE-001..003, CMB-EDA-002, CMB-CMB-001 | 306; edad de otros códigos; sexo por código; edad ↔ CIE-10; CIE-10 ↔ prestación | pendiente      | Sin fuente oficial identificada: la DA 002-2024 V.02 (anexos 1-5, p. 10) no contiene tablas de edad, sexo ni diagnósticos por código; el Vol. 2 OMS no publica restricciones de edad |

Servicios nuevos en `ServiciosMotor`: `sexoCie(codigo)` (lista OMS: coincidencia por categoría de 3 caracteres o subcategoría de 4, sin punto) y `prestaciones.buscar(codigo)` (curso de vida 301-306 y CRED 001/118/119 de `src/data/sis/prestaciones-da002.json`, que solo incluye códigos cuyo nombre en la directiva fija un grupo de edad; el 002 se excluye por redacción ambigua). La lista OMS está en `src/data/catalogos/cie10-sexo-oms.json`, generada del texto oficial y validada con `TablaSexoOms` (conteos, sin duplicados ni cruces); Z91.7 no tiene equivalente en el catálogo MINSA.

## Pruebas

`tests/unit/reglas.test.ts` y `tests/unit/combinaciones.test.ts` validan el conjunto con Zod y ejecuta **cada** caso positivo (debe dar `correcto`, o `pendiente` si la regla lo está) y negativo (debe dar su severidad), con un catálogo simulado.

## Añadir una regla

1. Confirmar la fuente con el curador normativo; registrar el documento si no existe.
2. Añadir la regla al JSON con casos positivos y negativos.
3. Si hace falta un predicado nuevo, implementarlo puro y con prueba propia.
4. Subir `version` del conjunto; `pnpm validate:data && pnpm test`.
