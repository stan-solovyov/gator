import { clearUsers } from "../lib/db/queries/users.js";

export async function handlerReset(cmdName: string, ...args: string[]) {
  await clearUsers();
}
