/**
 * Esquemas Zod de todos los datos del proyecto.
 * Son la única definición de forma de los datos: los usan las páginas Astro (en build),
 * las pruebas Vitest y el script `pnpm validate:data`.
 */
import { z } from 'zod';

/** Estado de verificación de un dato respecto a su fuente. */
export const EstadoDato = z.enum([
  'verificado', // contrastado con el texto oficial, con numeral/página
  'referencial', // tomado del material de estudio de referencia; numeral pendiente
  'pendiente', // no publicado como válido hasta verificar
]);
export type EstadoDato = z.infer<typeof EstadoDato>;

export const FuenteRef = z.object({
  normaId: z.string().min(1),
  seccion: z.string().optional(),
  pagina: z.string().optional(),
  nota: z.string().optional(),
});
export type FuenteRef = z.infer<typeof FuenteRef>;

/* ------------------------------------------------------------------ */
/* Biblioteca normativa                                                */
/* ------------------------------------------------------------------ */

export const EstadoNorma = z.enum([
  'verificado',
  'verificado-parcial',
  'referencial',
  'pendiente',
  'derogado',
  'referencia-secundaria',
]);
export type EstadoNorma = z.infer<typeof EstadoNorma>;

const fechaIso = z.string().regex(/^\d{4}(-\d{2}-\d{2})?$/, 'Fecha AAAA o AAAA-MM-DD');

export const Norma = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  tipo: z.enum([
    'material-educativo',
    'documento-tecnico',
    'directiva',
    'resolucion-ministerial',
    'resolucion-jefatural',
    'nota-de-prensa',
    'manual',
    'guia',
    'catalogo',
  ]),
  titulo: z.string().min(5),
  numero: z.string().nullable(),
  emisor: z.string().min(2),
  fechaPublicacion: fechaIso.nullable(),
  fechaVigencia: fechaIso.nullable(),
  estado: EstadoNorma,
  estadoDetalle: z.string().min(10),
  aprobadaPor: z.string().nullable(),
  deroga: z.array(z.string()),
  modificaciones: z.array(z.string()),
  urlOficial: z.url().nullable(),
  evidencia: z.array(z.url()),
  fechaRevision: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  sha256: z
    .string()
    .regex(/^[a-f0-9]{64}$/)
    .nullable(),
  seccionesRelevantes: z.array(z.string()),
});
export type Norma = z.infer<typeof Norma>;

/* ------------------------------------------------------------------ */
/* HIS                                                                 */
/* ------------------------------------------------------------------ */

export const GrupoItem = z.enum(['general', 'paciente', 'atencion']);
export type GrupoItem = z.infer<typeof GrupoItem>;

export const HisItem = z.object({
  num: z.number().int().min(1).max(22),
  slug: z.string().regex(/^\d{2}-[a-z0-9-]+$/),
  nombre: z.string().min(2),
  grupo: GrupoItem,
  resumen: z.string().min(10),
  reglas: z.array(z.string().min(5)).min(1),
  ejemplo: z.string().optional(),
  tags: z.array(z.string()),
  fuentes: z.array(FuenteRef).min(1),
  alertas: z.array(z.string()),
});
export type HisItem = z.infer<typeof HisItem>;

/* ------------------------------------------------------------------ */
/* FUA                                                                 */
/* ------------------------------------------------------------------ */

export const NotaCampo = z.object({
  /** referencial: dato del material no presente en la norma; sin-criterio: la norma no lo desarrolla;
   *  inconsistencia: contradicción dentro de la propia norma. */
  tipo: z.enum(['referencial', 'sin-criterio', 'inconsistencia']),
  texto: z.string().min(10),
  fuente: FuenteRef,
});
export type NotaCampo = z.infer<typeof NotaCampo>;

export const FuaCampo = z
  .object({
    num: z.number().int().min(1),
    slug: z.string().regex(/^\d{2}-[a-z0-9-]+$/),
    nombre: z.string().min(2),
    detalle: z.string().min(10),
    estado: EstadoDato,
    fuentes: z.array(FuenteRef).min(1),
    notas: z.array(NotaCampo).optional(),
  })
  .refine((c) => c.estado !== 'verificado' || c.fuentes.every((f) => f.seccion && f.pagina), {
    message: 'Un campo verificado debe citar sección y página en cada fuente',
  });
export type FuaCampo = z.infer<typeof FuaCampo>;

/* ------------------------------------------------------------------ */
/* Curso de vida                                                       */
/* ------------------------------------------------------------------ */

export const CodigoCursoVida = z
  .object({
    codigo: z.string().regex(/^3\d{2}$/),
    nombre: z.string().nullable(),
    rango: z.string().nullable(),
    edades: z.object({ min: z.number().int().min(0), max: z.number().int().nullable() }).nullable(),
    estado: EstadoDato,
    fuentes: z.array(FuenteRef).min(1),
  })
  .refine((c) => c.estado === 'pendiente' || (c.nombre !== null && c.edades !== null), {
    message: 'Un código no pendiente debe tener nombre y rango de edad',
  })
  .refine((c) => c.estado !== 'pendiente' || c.nombre === null, {
    message: 'Un código pendiente no debe publicar una descripción no verificada',
  });
export type CodigoCursoVida = z.infer<typeof CodigoCursoVida>;

export const CursoVida = z.object({
  finalidad: z.string(),
  ambito: z.string(),
  codes: z.array(CodigoCursoVida),
  rangeNote: z.string(),
  rules: z.array(z.object({ title: z.string(), detail: z.string() })),
});
export type CursoVida = z.infer<typeof CursoVida>;

/* ------------------------------------------------------------------ */
/* Catálogos auxiliares                                                */
/* ------------------------------------------------------------------ */

export const TablaAuxiliar = z.object({
  id: z.string(),
  titulo: z.string(),
  itemRef: z.string(),
  completitud: z.enum(['completa', 'parcial', 'muestra']),
  nota: z.string(),
  fuentes: z.array(FuenteRef).min(1),
  filas: z.array(
    z
      .object({
        codigo: z.string().min(1),
        etiqueta: z.string().nullable(),
        nota: z.string().optional(),
        estado: EstadoDato,
      })
      .refine((f) => f.estado === 'pendiente' || f.etiqueta !== null, {
        message: 'Una fila no pendiente debe tener etiqueta',
      }),
  ),
});
export type TablaAuxiliar = z.infer<typeof TablaAuxiliar>;

/* ------------------------------------------------------------------ */
/* Glosario y academia                                                 */
/* ------------------------------------------------------------------ */

export const EntradaGlosario = z.object({
  termino: z.string().min(2),
  definicion: z.string().min(10),
  ver: z.string().optional(),
  fuentes: z.array(FuenteRef).min(1),
});
export type EntradaGlosario = z.infer<typeof EntradaGlosario>;

export const Flashcard = z.object({ front: z.string(), back: z.string(), tag: z.string() });
export type Flashcard = z.infer<typeof Flashcard>;

/* ------------------------------------------------------------------ */
/* Novedades (changelog de software, contenidos y reglas)              */
/* ------------------------------------------------------------------ */

export const Novedad = z.object({
  fecha: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  version: z.string(),
  ambito: z.enum(['software', 'contenido', 'reglas', 'catalogos', 'normativa']),
  titulo: z.string(),
  cambios: z.array(z.string()).min(1),
});
export type Novedad = z.infer<typeof Novedad>;

/* ------------------------------------------------------------------ */
/* Lista OMS de categorías CIE-10 limitadas a un sexo (Vol. 2, Anexo 7.8) */
/* ------------------------------------------------------------------ */

const CodigoOms = z.string().regex(/^[A-Z]\d{2}(\.\d)?$/, 'Código OMS de 3 caracteres o subcategoría X00.0');

export const TablaSexoOms = z
  .object({
    fuente: FuenteRef,
    criterio: z.string().min(20),
    coincidencia: z.string().min(20),
    femenino: z.array(CodigoOms).min(1),
    masculino: z.array(CodigoOms).min(1),
    conteos: z.object({ femenino: z.number().int(), masculino: z.number().int() }),
    sinCorrespondenciaEnCatalogoMinsa: z.array(CodigoOms),
  })
  .superRefine((t, ctx) => {
    if (t.conteos.femenino !== t.femenino.length || t.conteos.masculino !== t.masculino.length)
      ctx.addIssue({ code: 'custom', message: 'Los conteos no coinciden con las listas' });
    const f = new Set(t.femenino);
    if (f.size !== t.femenino.length || new Set(t.masculino).size !== t.masculino.length)
      ctx.addIssue({ code: 'custom', message: 'Códigos duplicados' });
    const cruce = t.masculino.filter((c) => f.has(c));
    if (cruce.length)
      ctx.addIssue({ code: 'custom', message: `Códigos en ambas listas: ${cruce.join(', ')}` });
  });
export type TablaSexoOms = z.infer<typeof TablaSexoOms>;

/* ------------------------------------------------------------------ */
/* Códigos prestacionales SIS con grupo de edad en la DA 002-2024 V.02 */
/* ------------------------------------------------------------------ */

export const PrestacionesSisDirectiva = z.object({
  fuente: FuenteRef,
  nota: z.string().min(1),
  codigos: z
    .array(
      z
        .object({
          codigo: z.string().regex(/^\d{3}$/),
          nombre: z.string().min(1),
          textoLiteral: z.string().min(1),
          edades: z.object({ min: z.number().int().min(0), max: z.number().int().min(0) }),
          pagina: z.string().min(1),
        })
        .refine((c) => c.edades.min <= c.edades.max, { message: 'Rango de edad invertido' })
        .refine((c) => c.textoLiteral.includes(c.codigo), {
          message: 'El texto literal debe contener el código citado',
        }),
    )
    .min(1)
    .refine((cs) => new Set(cs.map((c) => c.codigo)).size === cs.length, {
      message: 'Códigos duplicados',
    }),
});
export type PrestacionesSisDirectiva = z.infer<typeof PrestacionesSisDirectiva>;
