import type { State, Pokemon } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  const pokemonName = args[0]?.toLowerCase();
  if (!pokemonName) {
    console.log("Please provide a Pokemon name to catch.");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  try {
    const apiPokemon = await state.pokeapi.fetchPokemon(pokemonName);

    const catchRate = Math.max(0.1, 1 - apiPokemon.base_experience / 300);
    const caught = Math.random() < catchRate;

    if (caught) {
      console.log(`${pokemonName} was caught!`);

      const pokemon: Pokemon = {
        name: apiPokemon.name,
        height: apiPokemon.height,
        weight: apiPokemon.weight,
        stats: apiPokemon.stats.map((s) => ({
          name: s.stat.name,
          value: s.base_stat,
        })),
        types: apiPokemon.types.map((t) => t.type.name),
      };

      state.pokedex[pokemon.name] = pokemon;
    } else {
      console.log(`${pokemonName} escaped!`);
    }
  } catch (err) {
    console.error("Error catching Pokemon:", err);
  }
}
