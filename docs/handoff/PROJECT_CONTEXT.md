# Contexto del proyecto

## Qué es

**HIS & FUA Academy** (JIMDEV): plataforma educativa web para aprender el registro de la **Hoja HIS** (Sistema de Información HIS del MINSA, registro diario de atenciones) y del **FUA** (Formato Único de Atención del SIS), su codificación (CIE-10, CPMS, códigos prestacionales) y el control de calidad del registro.

Reconstruye y amplía el sitio de referencia <https://jylmdev-cyber.github.io/ayuda-his-fuas/> (repositorio `jylmdev-cyber/ayuda-his-fuas`), una SPA React con el contenido en un único archivo.

## Para quién

Digitadores HIS, personal asistencial, responsables de estadística, auditores de prestaciones y estudiantes de ciencias de la salud en el Perú.

## Límites

- Herramienta **educativa independiente**: no es aplicativo oficial del MINSA ni del SIS; no emite certificados con apariencia de acreditación.
- Una simulación sin hallazgos no garantiza la aceptación oficial.
- Solo datos ficticios; sin recogida de datos; sin analítica.

## Fuentes de conocimiento

Biblioteca normativa en `src/data/normativa/documentos.json` (11 documentos) con estado por documento. Principales:

| Documento                                                                                                             | Estado                                              |
| --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Directiva Administrativa 002-2024-SIS/GREP V.02 (RJ 000178-2024-SIS/J, publicada 2024-11-30; deja sin efecto la V.01) | Verificación parcial                                |
| Directiva Administrativa 001-2025-SIS/GREP V.01 (vigencia 2025-10-01; RJ 000115-2025-SIS/J por confirmar)             | Verificación parcial                                |
| RJ 000161-2026-SIS/J (deja sin efecto la DA 002-2016)                                                                 | Verificación parcial                                |
| RM 447-2024-MINSA (uso y cese de códigos CIE-10), RM 550-2023-MINSA (CPMS)                                            | Referencial                                         |
| Documento técnico HIS MINSA 2025, documento técnico de códigos por curso de vida, RM 975-2017                         | Pendiente (sin texto oficial revisado)              |
| Material de estudio «Llenado de HIS y FUA» (base del sitio de referencia)                                             | Pendiente como norma; usado como fuente referencial |

Inconsistencias detectadas en el material de referencia: INC-01..INC-12 en [AUDIT_CURRENT_SITE.md](../audit/AUDIT_CURRENT_SITE.md) §5.

## Glosario mínimo

- **HIS**: Health Information System, registro diario de atenciones del MINSA (22 ítems en la hoja).
- **FUA**: Formato Único de Atención del SIS (17 campos según el material de estudio, no verificados contra el anexo oficial).
- **CIE-10**: Clasificación Internacional de Enfermedades (versión MINSA). **CPMS**: Catálogo de Procedimientos Médicos y Sanitarios.
- **Códigos prestacionales**: códigos SIS de prestación; 301-306 corresponden al curso de vida (306 sin asignación verificada).
- **Tipo de diagnóstico P/D/R**: presuntivo, definitivo, repetido (denominaciones por verificar).
