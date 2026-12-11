import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  CursoVida,
  EntradaGlosario,
  Flashcard,
  FuaCampo,
  HisItem,
  Norma,
  Novedad,
  TablaAuxiliar,
} from '@/schemas';
import items from '@/data/his/items.json';
import campos from '@/data/fua/campos.json';
import cursoVida from '@/data/curso-de-vida.json';
import documentos from '@/data/normativa/documentos.json';
import auxiliares from '@/data/catalogos/auxiliares.json';
import glosario from '@/data/glosario.json';
import flashcards from '@/data/academia/flashcards.json';
import novedades from '@/data/novedades.json';
import { crearIndiceCodigos, expandirCie, expandirCpms, aCsv, celdaCsv } from '@/modules/catalogos/catalogo';

const idsNormas = new Set(documentos.map((d) => d.id));
const fuentesValidas = (fs: { normaId: string }[]) => fs.every((f) => idsNormas.has(f.normaId));

describe('esquemas de datos', () => {
  it('ítems HIS: 22 ítems, numerados 1-22, slugs únicos y fuentes registradas', () => {
    const parsed = items.map((i) => HisItem.parse(i));
    expect(parsed).toHaveLength(22);
    expect(parsed.map((i) => i.num)).toEqual(Array.from({ length: 22 }, (_, k) => k + 1));
    expect(new Set(parsed.map((i) => i.slug)).size).toBe(22);
    for (const i of parsed) expect(fuentesValidas(i.fuentes), `ítem ${i.num}`).toBe(true);
  });

  it('campos FUA: 17 campos, slugs únicos', () => {
    const parsed = campos.map((c) => FuaCampo.parse(c));
    expect(parsed).toHaveLength(17);
    expect(new Set(parsed.map((c) => c.slug)).size).toBe(17);
    for (const c of parsed) expect(fuentesValidas(c.fuentes)).toBe(true);
  });

  it('campos FUA: contrastados con los anexos 01 y 03 de la DA 002-2024 V.02, con página', () => {
    const parsed = campos.map((c) => FuaCampo.parse(c));
    for (const c of parsed) {
      expect(c.estado, `campo ${c.num}`).toBe('verificado');
      expect(
        c.fuentes.every(
          (f) => f.normaId === 'directiva-002-2024-sis-grep-v02' && /Anexo N° 0[13]/.test(f.seccion ?? ''),
        ),
        `campo ${c.num}`,
      ).toBe(true);
      for (const n of c.notas ?? []) {
        expect(fuentesValidas([n.fuente]), `nota del campo ${c.num}`).toBe(true);
        // Lo que solo procede del material nunca se atribuye a la directiva.
        if (n.tipo === 'referencial') expect(n.fuente.normaId).not.toBe('directiva-002-2024-sis-grep-v02');
      }
    }
    // Afirmaciones del material que la directiva no recoge quedan como notas, no en el detalle verificado.
    const detalle = parsed.map((c) => c.detalle).join(' ');
    expect(detalle).not.toMatch(/24 horas|RC 06|sin abreviaturas/);
  });

  it('campos FUA: un campo verificado sin página es rechazado', () => {
    const c = FuaCampo.safeParse({ ...campos[0], fuentes: [{ normaId: 'directiva-002-2024-sis-grep-v02' }] });
    expect(c.success).toBe(false);
  });

  it('curso de vida: 301-306, con 306 pendiente y SIN descripción inventada', () => {
    const cv = CursoVida.parse(cursoVida);
    expect(cv.codes.map((c) => c.codigo)).toEqual(['301', '302', '303', '304', '305', '306']);
    const c306 = cv.codes.find((c) => c.codigo === '306')!;
    expect(c306.estado).toBe('pendiente');
    expect(c306.nombre).toBeNull();
    expect(c306.edades).toBeNull();
  });

  it('curso de vida: rangos de 302 a 305 contiguos y sin solapamiento', () => {
    const cv = CursoVida.parse(cursoVida);
    const r = cv.codes.filter((c) => c.edades).map((c) => c.edades!);
    for (let i = 1; i < r.length; i++) expect(r[i]!.min).toBe((r[i - 1]!.max ?? -1) + 1);
  });

  it('biblioteca normativa: IDs únicos, referencias de derogación existentes', () => {
    const parsed = documentos.map((d) => Norma.parse(d));
    expect(new Set(parsed.map((d) => d.id)).size).toBe(parsed.length);
    for (const d of parsed)
      for (const x of d.deroga) expect(idsNormas.has(x), `${d.id} deroga ${x}`).toBe(true);
  });

  it('tablas auxiliares: códigos únicos por tabla; financiador 7-9 pendientes', () => {
    const parsed = auxiliares.map((t) => TablaAuxiliar.parse(t));
    for (const t of parsed) expect(new Set(t.filas.map((f) => f.codigo)).size).toBe(t.filas.length);
    const fin = parsed.find((t) => t.id === 'financiador')!;
    for (const c of ['7', '8', '9']) expect(fin.filas.find((f) => f.codigo === c)?.estado).toBe('pendiente');
    expect(parsed.find((t) => t.id === 'pertenencia-etnica')?.completitud).toBe('muestra');
  });

  it('glosario, flashcards y novedades', () => {
    for (const g of glosario) expect(fuentesValidas(EntradaGlosario.parse(g).fuentes)).toBe(true);
    for (const f of flashcards) Flashcard.parse(f);
    for (const n of novedades) Novedad.parse(n);
  });

  it('ningún dato de ejemplo contiene los identificadores del material original', () => {
    const todo = JSON.stringify([items, glosario, campos]);
    expect(todo).not.toMatch(/25531200|15251342/);
  });
});

describe('catálogos publicados', () => {
  const cie = expandirCie(JSON.parse(readFileSync('public/data/cie10.json', 'utf8')));
  const cpms = expandirCpms(JSON.parse(readFileSync('public/data/cpms.json', 'utf8')));
  const meta = JSON.parse(readFileSync('public/data/catalogos-meta.json', 'utf8'));

  it('conteos coinciden con los metadatos', () => {
    expect(cie).toHaveLength(meta.conteos.cie10);
    expect(cpms).toHaveLength(meta.conteos.cpms);
    expect(cie.filter((f) => f.estado === 'cesado')).toHaveLength(meta.conteos.cie10Cesados);
  });

  it('sin códigos duplicados', () => {
    expect(new Set(cie.map((f) => f.codigo)).size).toBe(cie.length);
    expect(new Set(cpms.map((f) => f.codigo)).size).toBe(cpms.length);
  });

  it('sin mojibake en capítulos (INC-09)', () => {
    expect(cie.some((f) => f.capitulo.includes('ˆ'))).toBe(false);
  });

  it('índice de códigos', () => {
    const idx = crearIndiceCodigos(cie, cpms);
    expect(idx.existe('Z3591') || idx.existe('Z359')).toBe(true);
    expect(idx.existe('ZZZZZ')).toBe(false);
  });

  it('CSV escapa comillas y neutraliza fórmulas', () => {
    expect(celdaCsv('=1+1')).toBe("'=1+1");
    expect(celdaCsv('a "b", c')).toBe('"a ""b"", c"');
    expect(aCsv(cpms.slice(0, 2)).split('\r\n')).toHaveLength(3);
  });
});
