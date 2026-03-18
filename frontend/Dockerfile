FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .

ARG VITE_API_BASE_URL=/api
ARG VITE_POKEAPI_BASE_URL=https://pokeapi.co/api/v2
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
ENV VITE_POKEAPI_BASE_URL=$VITE_POKEAPI_BASE_URL

RUN npm run build

# ─── Production : Nginx écoute sur $PORT (injecté par Railway) ───
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
# On utilise le système de templates nginx pour substituer $PORT
COPY nginx.conf /etc/nginx/templates/default.conf.template
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
