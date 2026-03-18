const express = require('express');
const router  = express.Router();
const questions          = require('../data/questions');
const { selectPokemon }  = require('../data/pokemon');

// GET /api/quiz/questions — renvoie les questions du quiz
router.get('/questions', (req, res) => {
  res.json(questions);
});

// POST /api/quiz/result — calcule le Pokémon correspondant
// Body : { answers: [0, 2, 1, 3, …] }  (10 indices, un par question)
router.post('/result', (req, res) => {
  const { answers } = req.body;

  if (!Array.isArray(answers) || answers.length !== questions.length) {
    return res.status(400).json({
      error: `Vous devez fournir exactement ${questions.length} réponses.`,
    });
  }

  // Calculer les scores de types
  const typeScores = {};
  answers.forEach((answerIndex, questionIndex) => {
    const question = questions[questionIndex];
    if (!question) return;

    const option = question.options[answerIndex];
    if (!option) return;

    Object.entries(option.weights).forEach(([type, score]) => {
      typeScores[type] = (typeScores[type] || 0) + score;
    });
  });

  // Sélectionner le Pokémon
  const pokemon = selectPokemon(typeScores, answers);

  res.json({
    pokemon: {
      id:      pokemon.id,
      name:    pokemon.name,
      nameFr:  pokemon.nameFr,
      types:   pokemon.types,
    },
    typeScores, // optionnel, utile pour le debug
  });
});

module.exports = router;
