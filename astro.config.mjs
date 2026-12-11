// @ts-check
/* global process */
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

/**
 * Ruta base configurable para GitHub Pages (subdirectorio del repositorio).
 * - SITE_URL:  origen público, p. ej. https://jylmdev-cyber.github.io
 * - BASE_PATH: subdirectorio, p. ej. /his-fua-academy  (usar "/" para dominio propio)
 * Ver docs/decisions/ADR-0003-ruta-base.md
 */
const site = process.env.SITE_URL ?? 'https://jylmdev-cyber.github.io';
const base = process.env.BASE_PATH ?? '/his-fua-academy';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  output: 'static',
  build: { format: 'directory' },
  integrations: [sitemap()],
  markdown: { syntaxHighlight: false },
  // CSP mediante <meta> (GitHub Pages no permite cabeceras HTTP propias). Ver docs/security/SECURITY_PLAN.md
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "manifest-src 'self'",
        "worker-src 'self'",
      ],
      scriptDirective: { resources: ["'self'", "'wasm-unsafe-eval'"] },
      styleDirective: { resources: ["'self'"] },
    },
  },
  vite: {
    plugins: [tailwindcss()],
    // Sin inlining: las fuentes pequeñas se servirían como data: URI y la CSP (font-src 'self') las bloquearía.
    build: { assetsInlineLimit: 0 },
  },
});
