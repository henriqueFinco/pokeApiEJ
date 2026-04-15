import { Injectable } from '@nestjs/common';

const BASE_URL = 'https://pokeapi.co/api/v2';

@Injectable()
export class PokemonService {

  async getAll(limit: number = 1025, offset: number = 0) {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
    const data = await response.json();
    return data;
  }

  async getOne(nameOrId: string) {
    const response = await fetch(`${BASE_URL}/pokemon/${nameOrId.toLowerCase()}`);
    const data = await response.json();

    return {
      id: data.id,
      name: data.name,
      sprite: data.sprites.front_default,
      stats: data.stats.map(s => ({
        name: s.stat.name,
        value: s.base_stat,
      })),
    };
  }
}