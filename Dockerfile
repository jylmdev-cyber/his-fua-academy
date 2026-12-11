# syntax=docker/dockerfile:1
# HIS & FUA Academy — imagen de producción estática (build con Node LTS + servido con nginx sin privilegios).
# Uso: ver docs/operations/DOCKER.md

# ---------- Etapa 1: build ----------
FROM node:24-alpine AS build
WORKDIR /app

# Ruta base y origen: por defecto se sirve en la raíz del contenedor.
ARG BASE_PATH=/
ARG SITE_URL=http://localhost:8080
ENV BASE_PATH=${BASE_PATH} \
    SITE_URL=${SITE_URL} \
    ASTRO_TELEMETRY_DISABLED=1 \
    CI=true

# pnpm según packageManager de package.json (Corepack está incluido en Node 24).
RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm validate:data && pnpm build

# ---------- Etapa 2: servidor estático ----------
FROM nginxinc/nginx-unprivileged:alpine AS runtime
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
USER 101
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -q --spider http://127.0.0.1:8080/ || exit 1
