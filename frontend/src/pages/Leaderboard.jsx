import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

function spriteSmall(pokemonId) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;
}

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1)  return 'À l\'instant';
  if (m < 60) return `Il y a ${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `Il y a ${h}h`;
  return `Il y a ${Math.floor(h / 24)}j`;
}

export default function Leaderboard() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');

  useEffect(() => {
    fetch(`${API_BASE}/leaderboard`)
      .then(r => r.json())
      .then(data => { setResults(data); setLoading(false); })
      .catch(() => { setError('Impossible de charger le classement.'); setLoading(false); });
  }, []);

  return (
    <div className="page" style={{ justifyContent: 'flex-start', paddingTop: '3rem' }}>
      <div className="card" style={{ maxWidth: '700px' }}>
        <div className="text-center">
          <h1 className="title-pokemon">🏆 Classement</h1>
          <p className="mt-1" style={{ color: '#a0a8c0' }}>
            Tous les Dresseurs et leur Pokémon
          </p>
        </div>

        <div className="mt-4">
          {loading && (
            <p className="text-center mt-4" style={{ color: '#a0a8c0' }}>
              ⏳ Chargement…
            </p>
          )}

          {error && (
            <p className="text-center mt-4" style={{ color: '#ff6b6b' }}>{error}</p>
          )}

          {!loading && !error && results.length === 0 && (
            <p className="text-center mt-4" style={{ color: '#a0a8c0' }}>
              Aucun résultat pour l'instant. Sois le premier !
            </p>
          )}

          {!loading && results.length > 0 && (
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Dresseur</th>
                    <th>Pokémon</th>
                    <th style={{ textAlign: 'right' }}>Quand</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((r, idx) => (
                    <tr key={r.id}>
                      <td style={{ color: '#a0a8c0', width: '40px' }}>{idx + 1}</td>
                      <td style={{ fontWeight: 700 }}>{r.pseudo}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
                          <img
                            src={spriteSmall(r.pokemonId)}
                            alt={r.pokemon}
                            width={40}
                            height={40}
                            style={{ imageRendering: 'pixelated' }}
                          />
                          <span>{r.pokemon}</span>
                        </div>
                      </td>
                      <td style={{ color: '#a0a8c0', fontSize: '.85rem', textAlign: 'right' }}>
                        {timeAgo(r.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <nav className="mt-4">
          <Link to="/" className="btn btn-primary">🎮 Jouer</Link>
        </nav>
      </div>
    </div>
  );
}
