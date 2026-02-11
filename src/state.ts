
import { createInterface, type Interface } from "readline";
import { PokeAPI } from "./pokeapi.js";

export type Pokemon = {
  name: string;
  height: number;
  weight: number;
  stats: { name: string; value: number }[];
  types: string[];
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokedex: Record<string, Pokemon>;
  pokeapi: PokeAPI;
  nextLocationsURL?: string;
  prevLocationsURL?: string;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  const pokeapi = new PokeAPI();

  const state: State = {
    rl,
    commands: {},
    pokedex: {},
    pokeapi,
    nextLocationsURL: undefined,
    prevLocationsURL: undefined,
  };

  return state;
}
