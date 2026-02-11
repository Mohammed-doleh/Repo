import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandExplore } from "./command_explore.js";
import { commandMap } from "./command_map.js";
import { commandMapBack } from "./command_mapb.js";
import { commandPokedex } from "./command_pokedex.js";
import type { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: { name: "exit", description: "Exits the Pokedex", callback: commandExit },
    help: { name: "help", description: "Displays a help message", callback: commandHelp },
    catch: { name: "catch", description: "Catch a Pokemon", callback: commandCatch },
    inspect: { name: "inspect", description: "Inspect a caught Pokemon", callback: commandInspect },
    explore: { name: "explore", description: "Explore a location area", callback: commandExplore },
    map: { name: "map", description: "Show next 20 locations", callback: commandMap },
    mapb: { name: "mapb", description: "Show previous 20 locations", callback: commandMapBack },
    pokedex: { name: "pokedex", description: "Show all caught Pokemon", callback: commandPokedex },
  };
}
