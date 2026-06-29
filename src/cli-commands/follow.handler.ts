import { follow } from "../lib/db/queries/feed_follows.js";
import process from "process";
import { User } from "../lib/db/queries/users.js";

export async function handlerFollow(cmdName: string, user: User, ...args: string[]) {
  if (args.length !== 1) {
    console.error("Usage: follow <url>");
    process.exit(1);
  }

  const url = args[0];
  await follow(url);
}
