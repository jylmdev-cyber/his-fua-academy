# Política de seguridad

## Versiones con soporte

| Versión | Soporte |
| ------- | ------- |
| 0.1.x   | Sí      |

## Cómo reportar una vulnerabilidad

No abra un _issue_ público. Use **GitHub → Security → Report a vulnerability** (aviso privado) del repositorio, describiendo:

- componente y ruta afectados,
- pasos para reproducir y el impacto,
- versión o commit.

Plazos orientativos: acuse en 5 días hábiles, evaluación en 15 días, corrección según severidad.

## Alcance y modelo

Sitio estático sin servidor de aplicación, sin cuentas y sin base de datos remota. Superficies relevantes:

- scripts del cliente (simulador, buscadores, importación de ejercicios JSON);
- datos de catálogos servidos como JSON estático;
- cadena de suministro (dependencias npm, GitHub Actions);
- configuración de despliegue (GitHub Pages, imagen Docker/nginx).

Controles aplicados y riesgos residuales: [docs/security/SECURITY_PLAN.md](docs/security/SECURITY_PLAN.md).

## Datos personales

La plataforma no recoge datos personales. **No ingrese datos reales de pacientes** en los simuladores. Los ejercicios solo existen en memoria del navegador salvo que el usuario los exporte a un archivo.
