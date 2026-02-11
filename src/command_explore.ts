import type { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a location area name.");
    return;
  }

  const areaName = args.join("-").toLowerCase(); 

  console.log(`Exploring ${areaName}...`);

  try {
    const location = await state.pokeapi.fetchLocation(areaName);

    if (!location.pokemon_encounters || location.pokemon_encounters.length === 0) {
      console.log("No Pokemon found in this area.");
      return;
    }

    console.log("Found Pokemon:");
    for (const encounter of location.pokemon_encounters) {
      console.log(` - ${encounter.pokemon.name}`);
    }
  } catch (err) {
    console.error("Failed to explore:", err);
  }
}
