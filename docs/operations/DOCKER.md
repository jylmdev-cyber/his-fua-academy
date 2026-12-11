# Docker

## Requisitos

- Docker Engine 24+ con Compose v2.
- **Windows 11**: Docker Desktop con backend WSL 2 (Configuración → General → «Use the WSL 2 based engine»). Clone el repositorio preferentemente dentro del sistema de archivos de WSL (`\\wsl$\…`) para un desarrollo más rápido; desde `C:\` también funciona.

## Producción local (nginx)

```powershell
docker compose up --build
```

Abra <http://localhost:8080/>. La imagen compila con `BASE_PATH=/`, ejecuta `pnpm validate:data` y `pnpm build`, y sirve `dist/` con nginx sin privilegios, sistema de archivos de solo lectura y cabeceras de seguridad (`docker/nginx.conf`).

Para compilar con subdirectorio (como en GitHub Pages):

```powershell
docker build --build-arg BASE_PATH=/his-fua-academy --build-arg SITE_URL=http://localhost:8080 -t his-fua-academy:sub .
```

## Desarrollo con recarga

```powershell
docker compose --profile dev up dev
```

Abra <http://localhost:4321/>. `node_modules` vive en un volumen propio para no mezclar binarios nativos de Windows y Linux. En Windows, si la recarga no detecta cambios en archivos montados desde `C:\`, trabaje dentro de WSL.

## Notas

- Los puertos se publican solo en `127.0.0.1`.
- Verificado el 2026-12-11: imagen de ~99 MB, respuesta 200 en `/`, 404 propia, Pagefind servido, proceso como `uid=101(nginx)`.
- Pendiente: fijar `node:24-alpine` y `nginxinc/nginx-unprivileged:alpine` por digest.
