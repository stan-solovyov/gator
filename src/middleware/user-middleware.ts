import { UserCommandHandler } from "../cli-commands/user-command.handler.js";
import { readConfig } from "../config.js";
import { getUserByName } from "../lib/db/queries/users.js";
import { CommandHandler } from "../types/commandhandler.js";
import process from "process";

type middlewareLoggedIn = (handler: UserCommandHandler) => CommandHandler;

export function middlewareLoggedIn(handler: UserCommandHandler): CommandHandler {
  return async (cmdName: string, ...args: string[]) => {
    const userName = readConfig().currentUserName;
    const user = await getUserByName(userName);
    if (!user) {
      console.error(`User ${userName} not found`);
      process.exit(1);
    }

    await handler(cmdName, user!, ...args);
  };
}
