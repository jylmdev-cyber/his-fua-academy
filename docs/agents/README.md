# Roles de agentes

Definiciones de rol para trabajo multiagente. Cada rol indica su alcance, entradas, salidas y criterios de aceptación. Todos acatan [AGENTS.md](../../AGENTS.md).

| Rol                                                    | Alcance                                                             | No hace                                                |
| ------------------------------------------------------ | ------------------------------------------------------------------- | ------------------------------------------------------ |
| [Curador normativo](curador-normativo.md)              | `src/data/normativa`, estados de verificación, fuentes de cada dato | Escribir código de interfaz; activar reglas sin fuente |
| [Ingeniero de reglas](ingeniero-reglas.md)             | `src/data/reglas`, `src/modules/reglas`, casos de prueba            | Cambiar el estado normativo de una fuente              |
| [Desarrollador de interfaz](desarrollador-interfaz.md) | `src/pages`, `src/components`, `src/layouts`, estilos               | Editar datos normativos o catálogos                    |
| [Auditor de accesibilidad](auditor-accesibilidad.md)   | WCAG 2.2 AA, `tests/accessibility`                                  | Cambiar contenido normativo                            |
| [QA y seguridad](qa-seguridad.md)                      | Pruebas, CI, CSP, dependencias, Docker                              | Publicar o hacer push sin autorización                 |

Traspaso entre roles: siempre mediante `docs/handoff/HANDOFF.md` y una entrada en `SESSION_LOG.md`.
