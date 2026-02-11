export type APIPokemon = {
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  stats: { base_stat: number; stat: { name: string } }[];
  types: { type: { name: string } }[];
};
export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() {}

  async fetchLocations(url?: string): Promise<ShallowLocations> {
    const endpoint = url ?? `${PokeAPI.baseURL}/location-area/`;
    const res = await fetch(endpoint);
    if (!res.ok) throw new Error("Failed to fetch locations");
    return await res.json();
  }

  async fetchLocation(name: string): Promise<Location> {
    const endpoint = `${PokeAPI.baseURL}/location-area/${name}`;
    const res = await fetch(endpoint);
    if (!res.ok) throw new Error("Location not found");
    return await res.json();
  }

  async fetchPokemon(name: string): Promise<APIPokemon> {
    const res = await fetch(`${PokeAPI.baseURL}/pokemon/${name.toLowerCase()}`);
    if (!res.ok) throw new Error(`Pokemon not found: ${name}`);
    return res.json();
  }
}

export type ShallowLocations = {
  results: { name: string }[];
  next?: string;
  previous?: string;
};

export type Location = {
  name: string;
  pokemon_encounters: { pokemon: { name: string } }[];
};

export type Pokemon = {
  name: string;
  base_experience: number;
};
