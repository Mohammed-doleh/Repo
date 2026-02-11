import type { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]): Promise<void> {
  const name = args[0]?.toLowerCase();
  if (!name) {
    console.log("Please provide a Pokemon name to inspect.");
    return;
  }

  const caught = state.pokedex[name];
  if (!caught) {
    console.log("You have not caught that Pokemon.");
    return;
  }

  console.log(`Name: ${caught.name}`);
  console.log(`Height: ${caught.height}`);
  console.log(`Weight: ${caught.weight}`);
  console.log("Stats:");
  for (const stat of caught.stats) {
    console.log(`  -${stat.name}: ${stat.value}`);
  }
  console.log("Types:");
  for (const type of caught.types) {
    console.log(`  - ${type}`);
  }
}
