FROM node:20-alpine

WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./
COPY prisma ./prisma/

# Installer les dépendances et générer le client Prisma
RUN npm ci --omit=dev

# Copier le reste du code
COPY . .

# Exposer le port
EXPOSE 4000

# Lancer les migrations puis démarrer l'application
CMD ["sh", "-c", "npx prisma migrate deploy && node src/index.js"]
