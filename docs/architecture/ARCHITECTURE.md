# Arquitectura

## Visión general

Sitio **estático** generado con Astro (sin servidor de aplicación). Todo el conocimiento del dominio vive en **datos JSON versionados** validados con **Zod**; la lógica (motor de reglas, catálogos, edad) son **módulos TypeScript puros** sin dependencias del DOM, probados con Vitest. Las páginas Astro solo presentan.

```
src/data/*.json ──(Zod, en build)──► src/lib/data.ts ──► páginas .astro ──► dist/ (HTML + Pagefind)
        │                                                     │
        └──(Zod, en Vitest y validate:data)                    └─ scripts cliente (módulos) ─► src/modules/*
public/data/cie10.json, cpms.json ──(fetch en cliente)──► Explorador (MiniSearch) / Simulador (existencia de códigos)
```

## Capas

| Capa         | Ubicación                                     | Responsabilidad                                                                 | Depende de      |
| ------------ | --------------------------------------------- | ------------------------------------------------------------------------------- | --------------- |
| Datos        | `src/data/`, `public/data/`                   | Fuente de verdad (ítems, campos, normas, reglas, catálogos).                    | —               |
| Esquemas     | `src/schemas/`, `src/modules/reglas/tipos.ts` | Forma de los datos; invariantes (p. ej. un código pendiente no tiene nombre).   | Zod             |
| Dominio      | `src/modules/`                                | Motor de reglas, modelo HIS, catálogos, asistente de edad. Puro y determinista. | Esquemas        |
| Acceso       | `src/lib/data.ts`                             | Carga y valida todos los datos en build; falla el build si algo no cumple.      | Datos, esquemas |
| Presentación | `src/pages`, `src/components`, `src/layouts`  | HTML estático y scripts cliente mínimos.                                        | Acceso, dominio |

## Decisiones clave

- Generación estática y despliegue en GitHub Pages: sin backend, sin datos de usuario en servidores ([ADR-0001](../decisions/ADR-0001-sitio-estatico-astro.md)).
- JSON + Zod en lugar de Content Collections ([ADR-0004](../decisions/ADR-0004-datos-json-zod.md)).
- Reglas como datos con estado de revisión ([ADR-0005](../decisions/ADR-0005-estados-de-revision-de-reglas.md), [RULE_ENGINE.md](RULE_ENGINE.md)).
- Ruta base configurable ([ADR-0003](../decisions/ADR-0003-ruta-base.md)).
- Versiones y cadena de suministro ([ADR-0002](../decisions/ADR-0002-versiones-y-cadena-de-suministro.md)).

## Búsqueda

- **Global (Ctrl+K)**: Pagefind indexa `main[data-pagefind-body]` en build; el filtro `tipo` agrupa resultados. Se carga bajo demanda al abrir el diálogo.
- **Catálogos**: MiniSearch en cliente sobre `public/data/*.json`, con normalización sin tildes. Los catálogos no se indexan en Pagefind (demasiado volumen); el diálogo enlaza a la biblioteca.

## Estado en cliente

| Clave `localStorage`                        | Contenido                     |
| ------------------------------------------- | ----------------------------- |
| `hfa-tema`                                  | `auto` \| `claro` \| `oscuro` |
| `hfa-fav-cie10`, `hfa-fav-cpms`             | Códigos favoritos             |
| `hfa-recientes-cie10`, `hfa-recientes-cpms` | Búsquedas recientes           |

El simulador **no persiste** datos: solo exporta/importa un archivo JSON a petición del usuario. `/privacidad/` borra todas las claves `hfa-*`.

## Seguridad

CSP por `<meta>` con hashes generados por Astro, sin recursos de terceros, fuentes locales, sin `innerHTML` con datos no confiables, CSV con neutralización de fórmulas. Detalle: [SECURITY_PLAN.md](../security/SECURITY_PLAN.md).

## Módulos futuros

- Visores HIS/FUA (SVG accesible), simuladores FUA e integrado (reutilizan el motor con conjuntos `fua` e `int`), laboratorio de auditoría (casos JSON + motor), academia con IndexedDB (Dexie) y PWA (Workbox). Ver [IMPLEMENTATION_PLAN.md](../handoff/IMPLEMENTATION_PLAN.md).
