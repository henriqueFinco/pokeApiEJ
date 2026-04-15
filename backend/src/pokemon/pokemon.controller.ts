import { Controller, Get, Param, Query } from '@nestjs/common';
import { PokemonService } from './pokemon.service';

@Controller('pokemon')
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}

  @Get()
  getAll(
    @Query('limit') limit: number = 1025,
    @Query('offset') offset: number = 0,
  ) {
    return this.pokemonService.getAll(limit, offset);
  }

  @Get(':nameOrId')
  getOne(@Param('nameOrId') nameOrId: string) {
    return this.pokemonService.getOne(nameOrId);
  }
}