import { CommandsRegistry } from "../types/commands-registry.js";

export async function runCommand(registry: CommandsRegistry, cmdName: string, ...args: string[]) {
  const handler = registry[cmdName];
  if (!handler) {
    console.error(`Error: not enough arguments were provided.`);
    return 1;
  }

  await handler(cmdName, ...args);
}