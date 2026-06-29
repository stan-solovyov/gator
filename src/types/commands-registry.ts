import { CommandHandler } from "./commandhandler.js";

export type CommandsRegistry = {
  [commandName: string]: CommandHandler;
};