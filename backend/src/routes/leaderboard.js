const express       = require('express');
const router        = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma        = new PrismaClient();

// POST /api/save — enregistre pseudo + Pokémon obtenu
router.post('/save', async (req, res) => {
  const { pseudo, pokemonId, pokemonName } = req.body;

  if (!pseudo || !pokemonId || !pokemonName) {
    return res.status(400).json({ error: 'pseudo, pokemonId et pokemonName sont requis.' });
  }

  try {
    const result = await prisma.result.create({
      data: {
        pseudo:    String(pseudo).trim().slice(0, 50),
        pokemon:   String(pokemonName),
        pokemonId: Number(pokemonId),
      },
    });

    res.status(201).json(result);
  } catch (err) {
    console.error('Erreur /save :', err);
    res.status(500).json({ error: 'Erreur serveur lors de la sauvegarde.' });
  }
});

// GET /api/leaderboard — liste tous les résultats, du plus récent au plus ancien
router.get('/leaderboard', async (req, res) => {
  try {
    const results = await prisma.result.findMany({
      orderBy: { createdAt: 'desc' },
      take: 200,
      select: {
        id:        true,
        pseudo:    true,
        pokemon:   true,
        pokemonId: true,
        createdAt: true,
      },
    });

    res.json(results);
  } catch (err) {
    console.error('Erreur /leaderboard :', err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

module.exports = router;
