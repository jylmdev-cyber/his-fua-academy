/**
 * Expansión y consulta de los catálogos compactos (CIE-10 MINSA y CPMS).
 * Código puro: lo usan el cliente (biblioteca, simulador) y las pruebas.
 * Formato compacto heredado del pipeline de referencia: tablas de cadenas + tuplas.
 */

export type EstadoCie = 'vigente' | 'cesado' | 'adicion';

export interface FilaCie {
  tipo: 'cie10';
  codigo: string;
  codigoOms: string;
  descripcion: string;
  capitulo: string;
  grupo: string;
  nivel: string;
  estrategias: string[];
  estado: EstadoCie;
  referencia: string;
}

export interface FilaCpms {
  tipo: 'cpms';
  codigo: string;
  descripcion: string;
  grupo: string;
  seccion: string;
  subseccion: string;
}

export type FilaCatalogo = FilaCie | FilaCpms;

type TuplaCie = [string, string, string, number, number, string, number, number, number];
interface CieCompacto {
  estrategias: string[];
  capitulos: string[];
  grupos: string[];
  referencias: string[];
  items: TuplaCie[];
}
type TuplaCpms = [string, string, number, number, number];
interface CpmsCompacto {
  grupos: string[];
  secciones: string[];
  subsecciones: string[];
  items: TuplaCpms[];
}

const NIVELES: Record<string, string> = { c: 'Categoría', s: 'Subcategoría', e: 'Extensión MINSA' };
const ESTADOS: Record<number, EstadoCie> = { 0: 'vigente', 1: 'cesado', 2: 'adicion' };
const at = (arr: string[], i: number) => (i >= 0 ? (arr[i] ?? '') : '');

export function expandirCie(crudo: unknown): FilaCie[] {
  const d = crudo as CieCompacto;
  return d.items.map((i) => ({
    tipo: 'cie10',
    codigo: i[0],
    codigoOms: i[1],
    descripcion: i[2],
    capitulo: at(d.capitulos, i[3]),
    grupo: at(d.grupos, i[4]),
    nivel: NIVELES[i[5]] ?? i[5],
    estrategias: d.estrategias.filter((_, bit) => (i[6] & (1 << bit)) !== 0),
    estado: ESTADOS[i[7]] ?? 'vigente',
    referencia: at(d.referencias, i[8]),
  }));
}

export function expandirCpms(crudo: unknown): FilaCpms[] {
  const d = crudo as CpmsCompacto;
  return d.items.map((i) => ({
    tipo: 'cpms',
    codigo: i[0],
    descripcion: i[1],
    grupo: at(d.grupos, i[2]),
    seccion: at(d.secciones, i[3]),
    subseccion: at(d.subsecciones, i[4]),
  }));
}

/** Minúsculas y sin tildes, para búsquedas insensibles a acentos. */
export const normalizarTexto = (v: string): string => v.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/** Índice de consulta rápida por código para el motor de reglas. */
export function crearIndiceCodigos(cie: FilaCie[], cpms: FilaCpms[]) {
  const existentes = new Set<string>();
  const cesados = new Set<string>();
  for (const f of cie) {
    existentes.add(f.codigo.toUpperCase());
    if (f.estado === 'cesado') cesados.add(f.codigo.toUpperCase());
  }
  for (const f of cpms) existentes.add(f.codigo.toUpperCase());
  return {
    existe: (c: string) => existentes.has(c.toUpperCase()),
    cesado: (c: string) => cesados.has(c.toUpperCase()),
  };
}

/** Escapa un valor para CSV (RFC 4180) y neutraliza inyección de fórmulas. */
export function celdaCsv(v: string): string {
  const seguro = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
  return /[",\n\r;]/.test(seguro) ? `"${seguro.replaceAll('"', '""')}"` : seguro;
}

export function aCsv(filas: FilaCatalogo[]): string {
  const cab = ['tipo', 'codigo', 'descripcion', 'capitulo_o_seccion', 'estado'];
  const lineas = filas.map((f) =>
    [
      f.tipo,
      f.codigo,
      f.descripcion,
      f.tipo === 'cie10' ? f.capitulo : f.seccion,
      f.tipo === 'cie10' ? f.estado : '',
    ]
      .map(celdaCsv)
      .join(','),
  );
  return [cab.join(','), ...lineas].join('\r\n');
}
