import { handlerAddfeed } from "./cli-commands/addfeed.handler.js";
import { handlerAgg } from "./cli-commands/agg.handler.js";
import { handlerBrowse } from "./cli-commands/browse.handler.js";
import { handlerFeeds } from "./cli-commands/feeds.handler.js";
import { handlerFollow } from "./cli-commands/follow.handler.js";
import { handlerFollowing } from "./cli-commands/following.handler.js";
import { handlerLogin } from "./cli-commands/login.handler.js";
import { handlerRegister } from "./cli-commands/register.handler.js";
import { registerCommand } from "./cli-commands/register_command.handler.js";
import { handlerReset } from "./cli-commands/reset.handler.js";
import { runCommand } from "./cli-commands/run-command.js";
import { handlerUnfollow } from "./cli-commands/unfollow.handler.js";
import { handlerUsers } from "./cli-commands/users.handler.js";
import { middlewareLoggedIn } from "./middleware/user-middleware.js";
import { CommandHandler } from "./types/commandhandler.js";
import { CommandsRegistry } from "./types/commands-registry.js";
import process from "process";

async function main() {
  const commandRegistry:CommandsRegistry = {};
  registerCommand(commandRegistry, "login", handlerLogin);
  registerCommand(commandRegistry, "register", handlerRegister);
  registerCommand(commandRegistry, "reset", handlerReset);
  registerCommand(commandRegistry, "users", handlerUsers);
  registerCommand(commandRegistry, "agg", handlerAgg);
  registerCommand(commandRegistry, "addfeed", middlewareLoggedIn(handlerAddfeed));
  registerCommand(commandRegistry, "feeds", handlerFeeds);
  registerCommand(commandRegistry, "follow", middlewareLoggedIn(handlerFollow));
  registerCommand(commandRegistry, "following", middlewareLoggedIn(handlerFollowing));
  registerCommand(commandRegistry, "unfollow", middlewareLoggedIn(handlerUnfollow));
  registerCommand(commandRegistry, "browse", middlewareLoggedIn(handlerBrowse));

  if (process.argv.length < 3) {
    console.error("Error: No command provided.");
    process.exit(1);
  }

  await runCommand(commandRegistry, process.argv[2], ...process.argv.slice(3));
  process.exit(0)
}

main();

