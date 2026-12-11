import { defineConfig, devices } from '@playwright/test';

const BASE = (process.env.BASE_PATH ?? '/his-fua-academy').replace(/\/+$/, '');
/**
 * PW_CHANNEL permite usar un navegador ya instalado (p. ej. `msedge` o `chrome`) en lugar de
 * descargar Chromium con `playwright install`. En CI se usa el Chromium de Playwright.
 */
const channel = process.env.PW_CHANNEL;

export default defineConfig({
  testDir: 'tests',
  testMatch: ['e2e/**/*.spec.ts', 'accessibility/**/*.spec.ts'],
  fullyParallel: true,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: `http://localhost:4321${BASE}/`,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], ...(channel ? { channel } : {}) } },
    { name: 'mobile', use: { ...devices['Pixel 7'], ...(channel ? { channel } : {}) } },
  ],
  webServer: {
    command: 'pnpm preview --host 127.0.0.1 --port 4321',
    url: `http://localhost:4321${BASE}/`,
    reuseExistingServer: !process.env.CI,
  },
});
