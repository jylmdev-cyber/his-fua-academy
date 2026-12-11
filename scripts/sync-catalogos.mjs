#!/usr/bin/env node
/**
 * Copia los catálogos compactos CIE-10 MINSA y CPMS desde un directorio de origen
 * (por ejemplo, un clon local del repositorio de referencia «ayuda-his-fuas»)
 * a public/data/, aplicando correcciones de normalización documentadas.
 *
 * Uso: pnpm sync:catalogos <ruta-al-directorio-con-cie10.json-cpms.json-catalogos-meta.json>
 *
 * Correcciones aplicadas (ver docs/audit/AUDIT_CURRENT_SITE.md, INC-09):
 *  - Mojibake «ˆ» → «É» en textos (p. ej. HEMATOPOYˆTICOS → HEMATOPOYÉTICOS).
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, resolve } from 'node:path';

const origen = process.argv[2];
if (!origen) {
  console.error('Indique el directorio de origen. Ej.: pnpm sync:catalogos ../ayuda-his-fuas/public/data');
  process.exit(1);
}
const destino = resolve('public/data');
mkdirSync(destino, { recursive: true });

const corregir = (texto) => texto.replaceAll('ˆ', 'É');
const sha = (s) => createHash('sha256').update(s).digest('hex');

const resumen = {};
for (const nombre of ['cie10.json', 'cpms.json']) {
  const crudo = readFileSync(join(origen, nombre), 'utf8');
  const corregido = corregir(crudo);
  JSON.parse(corregido); // debe seguir siendo JSON válido
  writeFileSync(join(destino, nombre), corregido);
  resumen[nombre] = {
    sha256Origen: sha(crudo),
    sha256Publicado: sha(corregido),
    correcciones: (crudo.match(/ˆ/g) ?? []).length,
  };
}

const meta = JSON.parse(readFileSync(join(origen, 'catalogos-meta.json'), 'utf8'));
meta.sincronizado = new Date().toISOString().slice(0, 10);
meta.origen =
  'Pipeline del repositorio de referencia jylmdev-cyber/ayuda-his-fuas (scripts/import-catalogos.mjs)';
meta.archivos = resumen;
writeFileSync(join(destino, 'catalogos-meta.json'), JSON.stringify(meta, null, 2) + '\n');
console.log(JSON.stringify(resumen, null, 2));
