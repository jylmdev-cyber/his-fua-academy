/**
 * Flujos críticos de extremo a extremo sobre el build estático (pnpm build && pnpm test:e2e).
 * Solo datos ficticios.
 */
import { test, expect, type Page } from '@playwright/test';

/** Errores de consola y violaciones de CSP durante la navegación. */
function vigilarConsola(page: Page): string[] {
  const errores: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errores.push(m.text());
  });
  page.on('pageerror', (e) => errores.push(e.message));
  return errores;
}

test('inicio: carga sin errores de consola ni violaciones de CSP', async ({ page }) => {
  const errores = vigilarConsola(page);
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1, name: 'HIS & FUA Academy' })).toBeVisible();
  await expect(page.getByText('Plataforma educativa · no oficial')).toBeVisible();
  await page.waitForLoadState('networkidle');
  expect(errores).toEqual([]);
});

test('los 22 ítems HIS tienen página propia enlazada', async ({ page }) => {
  await page.goto('his/items/');
  const enlaces = page.locator('main a[href*="/his/items/"]');
  const hrefs = new Set(await enlaces.evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).pathname)));
  hrefs.delete(new URL('his/items/', page.url()).pathname);
  expect(hrefs.size).toBe(22);
  await page.goto('his/items/09-financiador-de-salud/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Financiador');
});

test('simulador HIS: el ejemplo ficticio se evalúa y un campo vacío genera error junto al campo', async ({
  page,
}) => {
  const errores = vigilarConsola(page);
  await page.goto('simuladores/his/');
  await page.getByRole('button', { name: 'Cargar ejemplo' }).click();
  const resumen = page.locator('[data-resumen]');
  await expect(resumen).toContainText('Errores');
  await expect(page.locator('[data-preview]')).toContainText('PUESTO DE SALUD EJEMPLO (FICTICIO)');

  // Vaciar el establecimiento (ítem 4) debe producir un hallazgo crítico y un error accesible en el campo.
  const establecimiento = page.getByLabel(/Establecimiento de salud/);
  await establecimiento.fill('');
  await establecimiento.blur();
  await expect(page.locator('[data-hallazgos]')).toContainText('HIS-CAB');
  const describedby = await establecimiento.getAttribute('aria-describedby');
  expect(describedby).toBeTruthy();
  expect(errores).toEqual([]);
});

test('catálogo CIE-10: búsqueda por texto con enlace permanente', async ({ page }) => {
  await page.goto('catalogos/cie10/?q=anemia');
  await expect(page.getByText(/resultado\(s\) de 15[.,]057 códigos/)).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('main').getByText('D53.2', { exact: true })).toBeVisible();
});

test('curso de vida: el asistente nunca sugiere el código pendiente 306', async ({ page }) => {
  await page.goto('curso-de-vida/');
  await page.getByLabel('Fecha de nacimiento (ficticia)').fill('2000-01-15');
  await page.getByLabel('Fecha de atención').fill('2026-03-10');
  await page.getByRole('button', { name: 'Calcular' }).click();
  const resultado = page.locator('#a-resultado');
  await expect(resultado).not.toBeEmpty();
  await expect(resultado).not.toContainText('306');
});

test('búsqueda global con Ctrl+K (Pagefind)', async ({ page }) => {
  await page.goto('his/');
  await page.keyboard.press('Control+k');
  const dialogo = page.getByRole('dialog');
  await expect(dialogo).toBeVisible();
  await page.locator('#buscador-input').fill('financiador');
  await expect(page.locator('#buscador-resultados')).toContainText('Financiador de Salud', {
    timeout: 10_000,
  });
  await page.keyboard.press('Escape');
  await expect(dialogo).toBeHidden();
});

test('privacidad: borrar datos locales elimina solo las claves hfa-*', async ({ page }) => {
  await page.goto('privacidad/');
  await page.evaluate(() => {
    localStorage.setItem('hfa-fav-cie10', '["Z359"]');
    localStorage.setItem('otra-app', 'x');
  });
  page.once('dialog', (d) => void d.accept());
  await page.locator('#borrar-datos').click();
  const claves = await page.evaluate(() => Object.keys(localStorage));
  expect(claves).not.toContain('hfa-fav-cie10');
  expect(claves).toContain('otra-app');
});

test('rutas antiguas redirigen a las nuevas', async ({ page }) => {
  await page.goto('simulador/');
  await page.waitForURL(/simuladores\/his\/$/);
});

test.describe('validador de combinaciones', () => {
  test('ejemplo coherente: sin observaciones y con comprobaciones pendientes declaradas', async ({
    page,
  }) => {
    const errores = vigilarConsola(page);
    await page.goto('simuladores/combinaciones/');
    await expect(page.locator('[data-estado-catalogo]')).toContainText('cargado', { timeout: 15_000 });
    await page.getByRole('button', { name: 'Ejemplo coherente' }).click();
    const veredicto = page.locator('[data-veredicto]');
    await expect(veredicto).toContainText('Sin observaciones en las reglas disponibles');
    await expect(veredicto).toContainText('no realizadas');
    await expect(page.locator('#cmb-edad')).toContainText('24 años');
    expect(errores).toEqual([]);
  });

  test('varón con diagnóstico obstétrico: advertencia OMS junto al campo sexo', async ({ page }) => {
    await page.goto('simuladores/combinaciones/');
    await page.getByRole('button', { name: 'Ejemplo: sexo inconsistente' }).click();
    await expect(page.locator('[data-veredicto]')).toContainText('Revise antes de registrar');
    await expect(page.locator('[data-hallazgos]')).toContainText('CMB-SEX-001');
    await expect(page.locator('#cmb-sexo-error')).toContainText('CMB-SEX-001');
  });

  test('código CPMS en la casilla CIE-10 y código 306: error y pendiente, nunca validado', async ({
    page,
  }) => {
    await page.goto('simuladores/combinaciones/');
    await page.getByLabel('Femenino (F)').check();
    await page.getByLabel('Fecha de nacimiento').fill('2000-01-01');
    await page.getByLabel('Diagnóstico CIE-10').fill('85018');
    await page.getByLabel('Código prestacional SIS').fill('306');
    await page.getByRole('button', { name: 'Validar combinación' }).click();
    await expect(page.locator('[data-veredicto]')).toContainText('Corrija antes de registrar');
    await expect(page.locator('#cmb-cie-error')).toContainText('CMB-DX-001');
    await expect(page.getByLabel('Diagnóstico CIE-10')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('[data-pendientes]')).toContainText('CMB-PRE-001');
  });
});

test('campo FUA: verificado con la directiva y notas separadas de lo verificado', async ({ page }) => {
  await page.goto('fua/campos/04-atencion/');
  await expect(page.getByText('Verificado').first()).toBeVisible();
  await expect(page.locator('[data-nota="sin-criterio"]')).toContainText('Hora');
  await expect(page.locator('[data-nota="referencial"]')).toContainText('curso de vida');
  await expect(page.getByRole('complementary', { name: 'Fuentes' })).toContainText('Anexo N° 03, 1.4');
});
