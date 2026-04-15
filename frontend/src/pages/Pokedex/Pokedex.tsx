import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllPokemon } from '../../services/api';
import Layout from '../../components/Layout/Layout';
import './Pokedex.css';

interface Pokemon {
  name: string;
  url: string;
}

// Extrai o ID do pokémon a partir da URL da PokeAPI
// Ex: "https://pokeapi.co/api/v2/pokemon/25/" → 25
function getIdFromUrl(url: string): number {
  const parts = url.split('/').filter(Boolean);
  return Number(parts[parts.length - 1]);
}

function Pokedex() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getAllPokemon(1025)
      .then(data => setPokemons(data.results))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <h1>Pokédex</h1>
      {loading ? (
        <p>Carregando...</p>
      ) : (
        <div className="pokedex-grid">
          {pokemons.map(pokemon => {
            const id = getIdFromUrl(pokemon.url);
            const sprite = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

            return (
              <div
                key={pokemon.name}
                className="pokedex-card"
                onClick={() => navigate(`/search/${pokemon.name}`)}
              >
                <img src={sprite} alt={pokemon.name} />
                <span>#{id}</span>
                <p>{pokemon.name}</p>
              </div>
            );
          })}
        </div>
      )}
    </Layout>
  );
}

export default Pokedex;