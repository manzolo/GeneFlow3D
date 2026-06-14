# syntax=docker/dockerfile:1

# ---------- Stage 1: build ----------
FROM node:24-alpine AS build
WORKDIR /app

# Installa le dipendenze sfruttando la cache dei layer.
COPY package*.json ./
RUN npm ci

# Compila l'app statica (Vite -> /app/dist).
COPY . .
ARG VITE_BASE=/
ENV VITE_BASE=${VITE_BASE}
RUN npm run build

# ---------- Stage 2: serve ----------
FROM nginx:1.27-alpine AS production
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -q --spider http://localhost/ || exit 1
CMD ["nginx", "-g", "daemon off;"]
