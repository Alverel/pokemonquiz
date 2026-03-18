import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const API_BASE      = import.meta.env.VITE_API_BASE_URL  || '/api';
const POKEAPI_BASE  = import.meta.env.VITE_POKEAPI_BASE_URL || 'https://pokeapi.co/api/v2';

// URL du sprite officiel via PokéAPI CDN
function spriteUrl(pokemonName) {
  return `${POKEAPI_BASE.replace('/api/v2', '')}/media/sprites/pokemon/other/official-artwork/${nameToId(pokemonName)}.png`;
}

// On utilise l'id pour le sprite
function spriteById(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export default function Result() {
  const navigate = useNavigate();
  const [saved, setSaved]     = useState(false);
  const [error, setError]     = useState('');
  const [imgError, setImgError] = useState(false);

  const raw    = sessionStorage.getItem('quizResult');
  const pseudo = sessionStorage.getItem('pseudo');

  // Rediriger si pas de résultat
  useEffect(() => {
    if (!raw || !pseudo) navigate('/', { replace: true });
  }, [raw, pseudo, navigate]);

  if (!raw || !pseudo) return null;

  const { pokemon } = JSON.parse(raw);

  // Sauvegarder automatiquement au premier rendu
  useEffect(() => {
    if (!pokemon || saved) return;

    fetch(`${API_BASE}/save`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        pseudo,
        pokemonId:   pokemon.id,
        pokemonName: pokemon.nameFr,
      }),
    })
      .then(r => { if (!r.ok) throw new Error(); setSaved(true); })
      .catch(() => setError('Impossible de sauvegarder le résultat.'));
  }, []);  // eslint-disable-line react-hooks/exhaustive-deps

  const spriteSource = spriteById(pokemon.id);

  return (
    <div className="page">
      <div className="card text-center">
        <p style={{ color: '#a0a8c0', fontSize: '1rem' }}>
          {pseudo}, tu es…
        </p>

        <h1 className="title-pokemon mt-1" style={{ fontSize: '2.5rem' }}>
          {pokemon.nameFr} !
        </h1>

        {/* Sprite */}
        <div className="sprite-wrap mt-3">
          {!imgError ? (
            <img
              src={spriteSource}
              alt={pokemon.nameFr}
              onError={() => setImgError(true)}
            />
          ) : (
            <div style={{ width: 180, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem' }}>
              🔮
            </div>
          )}
        </div>

        {/* Types */}
        <div className="mt-3">
          {pokemon.types.map(t => (
            <span key={t} className={`type-badge type-${t}`}>{t}</span>
          ))}
        </div>

        {saved && (
          <p className="mt-2" style={{ color: '#4caf50', fontSize: '.9rem' }}>
            ✅ Résultat sauvegardé !
          </p>
        )}
        {error && (
          <p className="mt-2" style={{ color: '#ff6b6b', fontSize: '.9rem' }}>{error}</p>
        )}

        {/* Actions */}
        <nav className="mt-4">
          <button
            className="btn btn-primary"
            onClick={() => {
              sessionStorage.removeItem('quizResult');
              navigate('/');
            }}
          >
            🔄 Rejouer
          </button>
          <Link to="/leaderboard" className="btn btn-secondary">
            🏆 Classement
          </Link>
        </nav>
      </div>
    </div>
  );
}
