#!/usr/bin/env node
/**
 * Validación integral de datos (pnpm validate:data).
 *
 * 1. Integridad de catálogos publicados: el SHA-256 de public/data/{cie10,cpms}.json
 *    debe coincidir con el registrado en catalogos-meta.json (detecta ediciones manuales).
 * 2. Referencias cruzadas: todo `normaId` citado en los datos existe en la biblioteca normativa;
 *    todo enlace `ver` del glosario apunta a una página existente.
 * 3. Esquemas Zod y casos de prueba de reglas: se delegan a Vitest
 *    (tests/unit/datos.test.ts, reglas.test.ts y combinaciones.test.ts), que importan los mismos esquemas
 *    que usa el build. Así hay una sola definición de forma de los datos.
 *
 * Sale con código 1 ante cualquier error.
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const raiz = resolve(import.meta.dirname, '..');
const errores = [];
const leerJson = (ruta) => JSON.parse(readFileSync(join(raiz, ruta), 'utf8'));

/* 1. Integridad de catálogos -------------------------------------------- */
const meta = leerJson('public/data/catalogos-meta.json');
for (const [nombre, info] of Object.entries(meta.archivos ?? {})) {
  const contenido = readFileSync(join(raiz, 'public/data', nombre));
  const sha = createHash('sha256').update(contenido).digest('hex');
  if (sha !== info.sha256Publicado) {
    errores.push(
      `public/data/${nombre}: SHA-256 ${sha.slice(0, 12)}… no coincide con catalogos-meta.json (${String(info.sha256Publicado).slice(0, 12)}…). Regenere con pnpm sync:catalogos.`,
    );
  }
}

/* 2. Referencias cruzadas ------------------------------------------------ */
const archivosDatos = [];
const recorrer = (dir) => {
  for (const nombre of readdirSync(dir)) {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) recorrer(ruta);
    else if (nombre.endsWith('.json')) archivosDatos.push(ruta);
  }
};
recorrer(join(raiz, 'src/data'));

const normas = new Set(leerJson('src/data/normativa/documentos.json').map((n) => n.id));
const buscarNormaIds = (valor, ruta, archivo) => {
  if (Array.isArray(valor)) valor.forEach((v, i) => buscarNormaIds(v, `${ruta}[${i}]`, archivo));
  else if (valor && typeof valor === 'object') {
    for (const [k, v] of Object.entries(valor)) {
      if (k === 'normaId' && typeof v === 'string' && !normas.has(v)) {
        errores.push(`${archivo} ${ruta}.normaId: «${v}» no existe en normativa/documentos.json`);
      }
      buscarNormaIds(v, `${ruta}.${k}`, archivo);
    }
  }
};
for (const archivo of archivosDatos) {
  const rel = relative(raiz, archivo).replaceAll('\\', '/');
  let datos;
  try {
    datos = JSON.parse(readFileSync(archivo, 'utf8'));
  } catch (e) {
    errores.push(`${rel}: JSON inválido (${e.message})`);
    continue;
  }
  buscarNormaIds(datos, '$', rel);
}

const existePagina = (ruta) => {
  const limpia = ruta.replace(/^\/+|\/+$/g, '');
  const base = join(raiz, 'src/pages', limpia);
  return [`${base}.astro`, join(base, 'index.astro')].some(existsSync);
};
for (const entrada of leerJson('src/data/glosario.json')) {
  if (entrada.ver && !existePagina(entrada.ver)) {
    errores.push(`glosario.json «${entrada.termino}»: ver «${entrada.ver}» no corresponde a ninguna página`);
  }
}

/* Resultado de las comprobaciones propias -------------------------------- */
if (errores.length) {
  console.error(`✖ ${errores.length} error(es) de datos:\n` + errores.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✔ Integridad de catálogos y referencias cruzadas (${archivosDatos.length} archivos de datos).`);

/* 3. Esquemas y casos de reglas (Vitest) ---------------------------------- */
const vitest = spawnSync(
  process.execPath,
  [
    join(raiz, 'node_modules/vitest/vitest.mjs'),
    'run',
    'tests/unit/datos.test.ts',
    'tests/unit/reglas.test.ts',
    'tests/unit/combinaciones.test.ts',
  ],
  { cwd: raiz, stdio: 'inherit' },
);
process.exit(vitest.status ?? 1);
