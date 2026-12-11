import { describe, expect, it } from 'vitest';
import { edadExacta, sugerirCodigo } from '@/modules/curso-vida/asistente';
import { CursoVida } from '@/schemas';
import datos from '@/data/curso-de-vida.json';

const codigos = CursoVida.parse(datos).codes;

describe('edadExacta', () => {
  it.each([
    ['2000-02-29', '2026-02-28', { anios: 25, meses: 11, dias: 30 }],
    ['2000-02-29', '2026-03-01', { anios: 26, meses: 0, dias: 0 }], // en años no bisiestos el cumpleaños se cuenta el 1 de marzo
    ['2014-06-15', '2026-06-14', { anios: 11, meses: 11, dias: 30 }],
    ['2014-06-15', '2026-06-15', { anios: 12, meses: 0, dias: 0 }],
  ])('%s → %s', (n, a, esperado) => expect(edadExacta(n, a)).toEqual(esperado));

  it('rechaza fechas inválidas o atención anterior al nacimiento', () => {
    expect(edadExacta('2026-02-30', '2026-03-01')).toBeNull();
    expect(edadExacta('2026-03-02', '2026-03-01')).toBeNull();
    expect(edadExacta('', '2026-03-01')).toBeNull();
  });
});

describe('sugerirCodigo', () => {
  it.each([
    [0, '301'],
    [11, '301'],
    [12, '302'],
    [17, '302'],
    [18, '303'],
    [29, '303'],
    [30, '304'],
    [59, '304'],
    [60, '305'],
    [99, '305'],
  ])('%i años → %s', (anios, cod) => expect(sugerirCodigo(anios, codigos).codigo?.codigo).toBe(cod));

  it('nunca sugiere el código 306 (pendiente de verificación)', () => {
    for (let e = 0; e <= 120; e++) expect(sugerirCodigo(e, codigos).codigo?.codigo).not.toBe('306');
  });
});
