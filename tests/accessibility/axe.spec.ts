/**
 * Accesibilidad automatizada (axe-core, reglas WCAG 2.0/2.1/2.2 A y AA) en temas claro y oscuro.
 * axe detecta una parte de los problemas: no sustituye la revisión manual con teclado y lector de pantalla.
 */
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const rutas = [
  './',
  'his/',
  'his/items/',
  'his/items/09-financiador-de-salud/',
  'fua/',
  'fua/campos/',
  'fua/campos/04-atencion/',
  'catalogos/cie10/?q=anemia',
  'catalogos/prestacionales/',
  'curso-de-vida/',
  'simuladores/his/',
  'simuladores/combinaciones/',
  'normativa/',
  'glosario/',
  'privacidad/',
];

for (const tema of ['claro', 'oscuro'] as const) {
  for (const ruta of rutas) {
    test(`axe [${tema}] ${ruta}`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem('hfa-tema', t), tema);
      await page.goto(ruta);
      await page.waitForLoadState('networkidle');
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const resumen = violations.map(
        (v) => `${v.id} (${v.impact}): ${v.nodes.length} nodo(s) → ${v.nodes[0]?.target.join(' ')}`,
      );
      expect(resumen).toEqual([]);
    });
  }
}
