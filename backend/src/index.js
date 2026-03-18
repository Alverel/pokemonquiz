require('dotenv').config();
const express = require('express');
const cors    = require('cors');

const quizRouter        = require('./routes/quiz');
const leaderboardRouter = require('./routes/leaderboard');

const app  = express();
const PORT = process.env.PORT || 4000;

// ─── Middlewares ─────────────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  methods: ['GET', 'POST'],
}));
app.use(express.json());

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use('/api/quiz',  quizRouter);
app.use('/api',       leaderboardRouter);

// Healthcheck pour Railway
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// ─── Démarrage ───────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Backend PokémonQuiz démarré sur le port ${PORT}`);
});
