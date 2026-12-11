/**
 * Asistente educativo de código prestacional por curso de vida (M10).
 * Solo usa códigos con rango de edad documentado; nunca sugiere códigos pendientes.
 */
import type { CodigoCursoVida } from '../../schemas';

export interface EdadExacta {
  anios: number;
  meses: number;
  dias: number;
}

const parse = (iso: string): Date | null => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [a, m, d] = iso.split('-').map(Number) as [number, number, number];
  const f = new Date(Date.UTC(a, m - 1, d));
  return f.getUTCFullYear() === a && f.getUTCMonth() === m - 1 && f.getUTCDate() === d ? f : null;
};

/** Edad cumplida a la fecha de atención (años, meses y días). Devuelve null si las fechas no son válidas. */
export function edadExacta(nacimientoIso: string, atencionIso: string): EdadExacta | null {
  const n = parse(nacimientoIso);
  const a = parse(atencionIso);
  if (!n || !a || a < n) return null;
  let anios = a.getUTCFullYear() - n.getUTCFullYear();
  let meses = a.getUTCMonth() - n.getUTCMonth();
  let dias = a.getUTCDate() - n.getUTCDate();
  if (dias < 0) {
    meses -= 1;
    dias += new Date(Date.UTC(a.getUTCFullYear(), a.getUTCMonth(), 0)).getUTCDate();
  }
  if (meses < 0) {
    anios -= 1;
    meses += 12;
  }
  return { anios, meses, dias };
}

export interface Sugerencia {
  codigo: CodigoCursoVida | null;
  motivo: string;
}

export function sugerirCodigo(anios: number, codigos: CodigoCursoVida[]): Sugerencia {
  const candidato = codigos.find(
    (c) =>
      c.estado !== 'pendiente' &&
      c.edades &&
      anios >= c.edades.min &&
      (c.edades.max === null || anios <= c.edades.max),
  );
  if (!candidato)
    return { codigo: null, motivo: 'No hay un código con rango de edad documentado para esta edad.' };
  return {
    codigo: candidato,
    motivo: `La edad cumplida (${anios} años) está dentro del rango «${candidato.rango}».`,
  };
}
