import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [pseudo, setPseudo] = useState('');
  const navigate = useNavigate();

  function handleStart(e) {
    e.preventDefault();
    const trimmed = pseudo.trim();
    if (!trimmed) return;
    // Stocker le pseudo dans sessionStorage pour le récupérer plus tard
    sessionStorage.setItem('pseudo', trimmed);
    navigate('/quiz');
  }

  return (
    <div className="page">
      <div className="card text-center">
        {/* Logo Pokéball simplifié en emoji */}
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>⚡</div>

        <h1 className="title-pokemon">Quel Pokémon es-tu ?</h1>
        <p className="mt-2" style={{ color: '#a0a8c0' }}>
          Réponds à 10 questions de personnalité et découvre quel Pokémon
          parmi les 151 originaux te correspond le mieux !
        </p>

        <form onSubmit={handleStart} className="mt-4 flex flex-col gap-1" style={{ gap: '1rem' }}>
          <input
            type="text"
            placeholder="Entre ton pseudo…"
            value={pseudo}
            onChange={e => setPseudo(e.target.value)}
            maxLength={50}
            autoFocus
          />
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!pseudo.trim()}
          >
            Commencer le quiz 🎮
          </button>
        </form>

        <nav>
          <a href="/leaderboard" className="btn btn-outline" style={{ fontSize: '.9rem', padding: '.5rem 1.25rem' }}>
            🏆 Voir le classement
          </a>
        </nav>
      </div>
    </div>
  );
}
