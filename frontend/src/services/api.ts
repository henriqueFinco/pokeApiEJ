const BASE_URL = 'http://localhost:3000';

export async function getAllPokemon(limit = 1025, offset = 0) {
  const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
  const data = await response.json();
  return data;
}

export async function getPokemon(nameOrId: string) {
  const response = await fetch(`${BASE_URL}/pokemon/${nameOrId}`);
  const data = await response.json();
  return data;
}