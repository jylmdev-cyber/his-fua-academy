# Sistema de diseño

Tokens en `src/styles/global.css` (`@theme` de Tailwind CSS 4).

## Color

| Token       | Valor     | Uso                                            |
| ----------- | --------- | ---------------------------------------------- |
| `ink`       | `#0F172A` | Texto principal, fondo oscuro                  |
| `brand-600` | `#2563EB` | Acción principal, enlaces                      |
| `teal-600`  | `#0D9488` | Acento sanitario (iconos, superficies grandes) |
| `cyan-500`  | `#06B6D4` | Acento en modo oscuro                          |
| `ok`        | `#16A34A` | Correcto                                       |
| `warn`      | `#D97706` | Advertencia / pendiente                        |
| `err`       | `#DC2626` | Error crítico                                  |
| `surface`   | `#F8FAFC` | Fondo claro                                    |

**Contraste (verificado con axe)**: `teal-600` y `slate-500` no alcanzan 4.5:1 para texto pequeño en todos los fondos. Para texto use `teal-700` (claro) y `slate-400` (oscuro); el texto blanco sobre turquesa usa `bg-teal-700`. Los estados nunca dependen solo del color: llevan icono y texto (`EstadoBadge`).

## Tipografía

Inter (texto), Manrope (títulos, `font-display`), JetBrains Mono (códigos, `font-mono`). Variables, servidas localmente con Fontsource (sin CDN; compatibles con la CSP).

## Temas

`auto` (sigue `prefers-color-scheme`), `claro`, `oscuro`; preferencia en `localStorage` `hfa-tema`, aplicada antes del primer pintado por un script en línea con hash en la CSP. Variante: `@custom-variant dark (&:where(.dark, .dark *))`.

## Componentes base

| Clase / componente                                 | Descripción                                                                                                                        |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `card`                                             | Contenedor con borde y fondo.                                                                                                      |
| `btn`, `btn-primary`, `btn-secondary`, `btn-ghost` | Botones (objetivo mínimo 24×24 px).                                                                                                |
| `input`, `label`                                   | Formularios.                                                                                                                       |
| `code-chip`                                        | Código CIE-10/CPMS en monoespaciada.                                                                                               |
| `prose-his`, `table-his`                           | Texto largo y tablas.                                                                                                              |
| `EstadoBadge`                                      | Estado normativo: verificado, verificación parcial, según material, pendiente, derogado, fuente secundaria, muestra/tabla parcial. |
| `Alerta`                                           | Avisos (info, aviso, error).                                                                                                       |
| `Fuentes`                                          | Lista de fuentes con enlace a la biblioteca normativa.                                                                             |
| `PageHeader`                                       | Migas de pan, antetítulo, título, descripción.                                                                                     |
| `Icon`                                             | Iconos Lucide en línea (`aria-hidden`).                                                                                            |

Las clases reutilizadas con `@apply` deben declararse con `@utility` (Tailwind 4).

## Accesibilidad

WCAG 2.2 AA como objetivo: enlace «saltar al contenido», foco visible, tablas con `caption` y contenedores desplazables enfocables (`tabindex="0"`, `role="region"`), errores de formulario con `aria-describedby` y `aria-live`, sin desbordamiento horizontal a 375 px.
