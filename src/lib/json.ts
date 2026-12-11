/** Serializa datos para incrustarlos en <script type="application/json"> sin riesgo de cerrar la etiqueta. */
export const jsonSeguro = (v: unknown): string =>
  JSON.stringify(v).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
