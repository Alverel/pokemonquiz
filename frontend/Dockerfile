FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
# Les variables VITE_ doivent être définies à la compilation
ARG VITE_API_BASE_URL=/api
ARG VITE_POKEAPI_BASE_URL=https://pokeapi.co/api/v2
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
ENV VITE_POKEAPI_BASE_URL=$VITE_POKEAPI_BASE_URL

RUN npm run build

# ─── Image de production avec Nginx ──────────────────────
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
# Config Nginx pour React Router (SPA)
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
