
import type { State } from "./state.js";
import { cleanInput } from "./repl_utils.js";

export function startREPL(state: State) {
  const { rl, commands } = state;

  rl.prompt();

  rl.on("line", async (line) => {
    const words = cleanInput(line);

    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const cmdName = words[0];
    const args = words.slice(1);

    const command = commands[cmdName];
    if (!command) {
      console.log("Unknown command");
      rl.prompt();
      return;
    }

    try {
      await command.callback(state, ...args);
    } catch (err) {
      console.error("Error:", err);
    }

    rl.prompt();
  });
}
