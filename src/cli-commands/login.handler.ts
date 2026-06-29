import { setUser } from "../config.js";
import { getUserByName } from "../lib/db/queries/users.js";

export async function handlerLogin(cmdName: string, ...args: string[]) {
  if (args.length < 1) {
    console.error("Error: Username is required for login.");
    process.exit(1);
  }

  const username = args[0];
  const existingUser = await getUserByName(username);
  if (!existingUser) {
    process.exit(1);
  }

  setUser(username);
  console.log(`User '${username}' has been logged in.`);
}
