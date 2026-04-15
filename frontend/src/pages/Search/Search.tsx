import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getPokemon } from '../../services/api';
import Layout from '../../components/Layout/Layout';
import './Search.css';

interface Stat { name: string; value: number; }
interface Pokemon { id: number; name: string; sprite: string; stats: Stat[]; }

function Search() {
  const { nameOrId } = useParams();
  const [query, setQuery] = useState(nameOrId || '');
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (name?: string) => {
    const term = name || query;
    if (!term) return;
    setLoading(true);
    setError('');
    setPokemon(null);
    try {
      const data = await getPokemon(term.toLowerCase());
      setPokemon(data);
    } catch {
      setError('Pokémon não encontrado.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (nameOrId) handleSearch(nameOrId);
  }, [nameOrId]);

  return (
    <Layout>
      <h1>Busca</h1>
      <div className="search-wrapper">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Nome ou ID do Pokémon"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
          />
          <button className="btn-primary" onClick={() => handleSearch()}>Buscar</button>
        </div>

        {loading && <p>Carregando...</p>}
        {error && <p style={{ color: '#f87171' }}>{error}</p>}

        {pokemon && (
          <div className="pokemon-card">
            <h2>{pokemon.name}</h2>
            <img src={pokemon.sprite} alt={pokemon.name} />
            <ul className="pokemon-stats">
              {pokemon.stats.map(stat => (
                <li key={stat.name}>
                  {stat.name} <span>{stat.value}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Search;