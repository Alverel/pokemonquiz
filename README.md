# 🎮 Quel Pokémon es-tu ?

Application web de quiz de personnalité basée sur les **151 premiers Pokémon**.
Stack : **React + Vite** (frontend) · **Node.js + Express** (backend) · **PostgreSQL + Prisma** (DB)

---

## 🗂️ Arborescence

```
pokemonquiz/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma          # Schéma Prisma (table Result)
│   ├── src/
│   │   ├── data/
│   │   │   ├── questions.js       # 10 questions + pondérations de type
│   │   │   └── pokemon.js         # 151 Pokémon + algo de sélection
│   │   ├── routes/
│   │   │   ├── quiz.js            # GET /api/quiz/questions · POST /api/quiz/result
│   │   │   └── leaderboard.js     # POST /api/save · GET /api/leaderboard
│   │   └── index.js               # Point d'entrée Express
│   ├── Dockerfile
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx           # Page d'accueil (saisie pseudo)
│   │   │   ├── Quiz.jsx           # Quiz (10 questions)
│   │   │   ├── Result.jsx         # Résultat + sprite Pokémon
│   │   │   └── Leaderboard.jsx    # /leaderboard
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── docker-compose.yml
└── .env.example
```

---

## 🚀 Démarrage rapide (développement local)

### Prérequis
- Node.js 18+
- PostgreSQL 14+ (ou Docker)

### 1. Cloner et installer

```bash
# Backend
cd backend
cp .env.example .env        # adapter DATABASE_URL si besoin
npm install
npx prisma migrate dev --name init
npm run dev                 # http://localhost:4000

# Frontend (autre terminal)
cd frontend
npm install
npm run dev                 # http://localhost:5173
```

---

## 🐳 Lancement avec Docker Compose

```bash
# À la racine du projet
docker compose up --build
```

L'application sera accessible sur **http://localhost**.

---

## 🚂 Déploiement sur Railway

Railway détecte automatiquement les Dockerfiles.

### Étapes

1. **Créer un projet Railway** et ajouter un plugin **PostgreSQL**.
2. **Ajouter deux services** depuis GitHub :
   - Service `backend` → root directory : `backend/`
   - Service `frontend` → root directory : `frontend/`

3. **Variables d'environnement** pour le backend :
   ```
   DATABASE_URL   = (copiée depuis le plugin PostgreSQL de Railway)
   FRONTEND_URL   = https://<ton-frontend>.railway.app
   PORT           = 4000
   ```

4. **Variables d'environnement** pour le frontend (Build args Vite) :
   ```
   VITE_API_BASE_URL         = https://<ton-backend>.railway.app/api
   VITE_POKEAPI_BASE_URL     = https://pokeapi.co/api/v2
   ```

5. Railway exécutera automatiquement `prisma migrate deploy` au démarrage du backend.

---

## 🔌 API

| Méthode | Endpoint               | Description                          |
|---------|------------------------|--------------------------------------|
| GET     | `/api/quiz/questions`  | Liste des 10 questions               |
| POST    | `/api/quiz/result`     | Calcule le Pokémon (body : answers)  |
| POST    | `/api/save`            | Enregistre pseudo + résultat         |
| GET     | `/api/leaderboard`     | Liste tous les résultats             |
| GET     | `/health`              | Healthcheck                          |

---

## 🧠 Algorithme de sélection

Le quiz comporte **10 questions × 4 choix**.
Chaque choix ajoute des points à un ou plusieurs des **15 types** Pokémon.

1. Les scores de tous les types sont sommés.
2. Le **type primaire** (score le plus élevé) définit le pool de candidats.
3. Le **type secondaire** réduit ce pool aux Pokémon bi-types correspondants.
4. Un **hash déterministe** des indices de réponses sélectionne le Pokémon exact.

> Ce mécanisme donne accès à la totalité des **151 Pokémon** selon les combinaisons de réponses.

---

## 📦 Technologies

| Couche     | Technologie                    |
|------------|--------------------------------|
| Frontend   | React 18, React Router 6, Vite |
| Backend    | Node.js, Express 4             |
| ORM        | Prisma 5                       |
| Base de données | PostgreSQL 16             |
| Sprites    | PokéAPI (GitHub CDN)           |
| Déploiement | Railway + Docker               |
