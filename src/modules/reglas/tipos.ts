/**
 * Tipos y esquemas del motor de reglas (M11).
 * Las reglas son DATOS (JSON) validados con Zod; el motor no contiene conocimiento normativo.
 * Ver docs/architecture/RULE_ENGINE.md
 */
import { z } from 'zod';
import { FuenteRef } from '../../schemas';

/** Lenguaje de condiciones declarativo, sin `eval`. */
export type Condicion =
  | { todas: Condicion[] }
  | { alguna: Condicion[] }
  | { no: Condicion }
  | { campo: string; presente: boolean }
  | { campo: string; igual: string }
  | { campo: string; en: string[] }
  | { campo: string; patron: string }
  | { campo: string; decimalesMax: number }
  | { campo: string; enteroNoNegativo: true }
  | { predicado: string };

export const Condicion: z.ZodType<Condicion> = z.lazy(() =>
  z.union([
    z.object({ todas: z.array(Condicion).min(1) }).strict(),
    z.object({ alguna: z.array(Condicion).min(1) }).strict(),
    z.object({ no: Condicion }).strict(),
    z.object({ campo: z.string(), presente: z.boolean() }).strict(),
    z.object({ campo: z.string(), igual: z.string() }).strict(),
    z.object({ campo: z.string(), en: z.array(z.string()).min(1) }).strict(),
    z
      .object({
        campo: z.string(),
        patron: z.string().refine((p) => {
          try {
            new RegExp(p);
            return true;
          } catch {
            return false;
          }
        }, 'Expresión regular inválida'),
      })
      .strict(),
    z.object({ campo: z.string(), decimalesMax: z.number().int().min(0) }).strict(),
    z.object({ campo: z.string(), enteroNoNegativo: z.literal(true) }).strict(),
    z.object({ predicado: z.string() }).strict(),
  ]),
);

export const Severidad = z.enum(['critico', 'advertencia', 'informacion']);
export type Severidad = z.infer<typeof Severidad>;

/**
 * Estado de revisión normativa de la regla:
 * - verificada: contrastada con el texto oficial (numeral/página).
 * - referencial: derivada del material de estudio de referencia; activa, numeral por verificar.
 * - pendiente: NO se activa; el motor devuelve «pendiente de verificación normativa».
 * - suspendida: retirada temporalmente; no se evalúa.
 */
export const EstadoRevision = z.enum(['verificada', 'referencial', 'pendiente', 'suspendida']);
export type EstadoRevision = z.infer<typeof EstadoRevision>;

export const Ambito = z.enum(['cabecera', 'atencion', 'diagnostico']);
export type Ambito = z.infer<typeof Ambito>;

const CasoPrueba = z.record(z.string(), z.record(z.string(), z.string()));

export const Regla = z.object({
  id: z.string().regex(/^[A-Z]{2,4}-[A-Z]{2,4}-\d{3}$/),
  version: z.string().regex(/^\d+\.\d+\.\d+$/),
  modulo: z.enum(['his', 'fua', 'integrado']),
  ambito: Ambito,
  campo: z.string(),
  itemRef: z.string(),
  tipo: z.enum(['validacion', 'aviso']),
  descripcion: z.string().min(10),
  aplicaSi: Condicion.optional(),
  requiere: z.array(z.string()).optional(),
  valida: Condicion.optional(),
  severidad: Severidad,
  mensaje: z.string().min(10),
  recomendacion: z.string().min(10),
  fuente: FuenteRef,
  vigenteDesde: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .nullable(),
  estadoRevision: EstadoRevision,
  motivoEstado: z.string().optional(),
  casos: z.object({
    positivos: z.array(CasoPrueba),
    negativos: z.array(CasoPrueba),
  }),
});
export type Regla = z.infer<typeof Regla>;

export const ConjuntoReglas = z
  .object({
    conjunto: z.string(),
    version: z.string().regex(/^\d+\.\d+\.\d+$/),
    fechaRevision: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    reglas: z.array(Regla).min(1),
  })
  .superRefine((c, ctx) => {
    const ids = new Set<string>();
    for (const r of c.reglas) {
      if (ids.has(r.id)) ctx.addIssue({ code: 'custom', message: `ID de regla duplicado: ${r.id}` });
      ids.add(r.id);
      if (r.tipo === 'validacion' && !r.valida)
        ctx.addIssue({ code: 'custom', message: `${r.id}: una validación requiere «valida»` });
      if ((r.estadoRevision === 'pendiente' || r.estadoRevision === 'suspendida') && !r.motivoEstado)
        ctx.addIssue({
          code: 'custom',
          message: `${r.id}: estado ${r.estadoRevision} requiere «motivoEstado»`,
        });
    }
  });
export type ConjuntoReglas = z.infer<typeof ConjuntoReglas>;

/** Clasificación de resultados exigida por M11. */
export type EstadoResultado =
  'correcto' | 'error' | 'advertencia' | 'informacion' | 'pendiente' | 'no-evaluable';

export interface Resultado {
  reglaId: string;
  version: string;
  estado: EstadoResultado;
  campo: string;
  itemRef: string;
  /** Ubicación dentro del registro, p. ej. «atencion[0].diagnosticos[1]». */
  ruta: string;
  mensaje: string;
  recomendacion: string;
  fuente: FuenteRef;
  estadoRevision: EstadoRevision;
}

/** Servicios opcionales (p. ej. catálogos cargados en el cliente). */
export interface ServiciosMotor {
  catalogo?: {
    existe(codigo: string): boolean;
    cesado(codigo: string): boolean;
  };
  /**
   * Restricción de sexo de un código CIE-10 según la lista OMS (Vol. 2, Anexo 7.8):
   * 'F' o 'M' si la categoría está limitada a, o es más probable en, un solo sexo; null si no figura.
   */
  sexoCie?: (codigo: string) => 'F' | 'M' | null;
  /** Códigos prestacionales incorporados con rango de edad documentado (hoy solo curso de vida). */
  prestaciones?: {
    buscar(codigo: string): { min: number | null; max: number | null; pendiente: boolean } | undefined;
  };
}
