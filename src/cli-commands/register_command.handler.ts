import { CommandsRegistry } from "../types/commands-registry.js";
import { CommandHandler } from "../types/commandhandler.js";

export async function registerCommand(registry: CommandsRegistry, cmdName: string, handler: CommandHandler) {
  registry[cmdName] = handler;
}