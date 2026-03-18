import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

export default function Quiz() {
  const navigate = useNavigate();

  const [questions, setQuestions]       = useState([]);
  const [currentIdx, setCurrentIdx]     = useState(0);
  const [answers, setAnswers]           = useState([]);
  const [selected, setSelected]         = useState(null);
  const [loading, setLoading]           = useState(true);
  const [submitting, setSubmitting]     = useState(false);
  const [error, setError]               = useState('');

  // Récupérer les questions au montage
  useEffect(() => {
    fetch(`${API_BASE}/quiz/questions`)
      .then(r => r.json())
      .then(data => {
        setQuestions(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Impossible de charger les questions. Vérifie que le backend est bien démarré.');
        setLoading(false);
      });
  }, []);

  // Si pas de pseudo → retour à l'accueil
  useEffect(() => {
    if (!sessionStorage.getItem('pseudo')) navigate('/', { replace: true });
  }, [navigate]);

  function handleSelect(optionIdx) {
    setSelected(optionIdx);
  }

  function handleNext() {
    if (selected === null) return;

    const newAnswers = [...answers, selected];
    setAnswers(newAnswers);
    setSelected(null);

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      // Soumettre les réponses au backend
      submitAnswers(newAnswers);
    }
  }

  async function submitAnswers(finalAnswers) {
    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/quiz/result`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers: finalAnswers }),
      });

      if (!res.ok) throw new Error('Erreur serveur');

      const data = await res.json();
      // Stocker le résultat pour la page résultat
      sessionStorage.setItem('quizResult', JSON.stringify(data));
      navigate('/result');
    } catch {
      setError('Erreur lors de la soumission. Réessaie !');
      setSubmitting(false);
    }
  }

  // ─── Affichage ─────────────────────────────────────────
  if (loading) {
    return (
      <div className="page">
        <div className="card text-center">
          <p style={{ fontSize: '2rem' }}>⏳</p>
          <p className="mt-2">Chargement des questions…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <div className="card text-center">
          <p style={{ fontSize: '2rem' }}>❌</p>
          <p className="mt-2" style={{ color: '#ff6b6b' }}>{error}</p>
          <button className="btn btn-primary mt-4" onClick={() => navigate('/')}>
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  if (submitting) {
    return (
      <div className="page">
        <div className="card text-center">
          <p style={{ fontSize: '3rem' }}>🔮</p>
          <h2 className="mt-2">Analyse de ta personnalité…</h2>
          <p className="mt-2" style={{ color: '#a0a8c0' }}>Le Pokémon se révèle !</p>
        </div>
      </div>
    );
  }

  const question   = questions[currentIdx];
  const progress   = ((currentIdx) / questions.length) * 100;
  const isLastQ    = currentIdx + 1 === questions.length;

  return (
    <div className="page">
      <div className="card">
        {/* En-tête */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '.5rem' }}>
          <span style={{ color: '#a0a8c0', fontSize: '.9rem' }}>
            Question {currentIdx + 1} / {questions.length}
          </span>
          <span style={{ color: '#a0a8c0', fontSize: '.9rem' }}>
            {sessionStorage.getItem('pseudo')}
          </span>
        </div>

        {/* Barre de progression */}
        <div className="progress-bar-wrap">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>

        {/* Question */}
        <h2 style={{ fontSize: '1.3rem' }}>{question.text}</h2>

        {/* Options */}
        <div className="options-grid">
          {question.options.map((opt, idx) => (
            <button
              key={idx}
              className={`option-btn${selected === idx ? ' selected' : ''}`}
              onClick={() => handleSelect(idx)}
            >
              {opt.text}
            </button>
          ))}
        </div>

        {/* Bouton suivant */}
        <div className="mt-4 text-center">
          <button
            className="btn btn-primary"
            onClick={handleNext}
            disabled={selected === null}
            style={{ opacity: selected === null ? 0.4 : 1 }}
          >
            {isLastQ ? '🎯 Voir mon Pokémon !' : 'Question suivante →'}
          </button>
        </div>
      </div>
    </div>
  );
}
