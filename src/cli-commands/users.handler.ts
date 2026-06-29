import { readConfig } from "../config.js";
import { getAllUsers } from "../lib/db/queries/users.js";

export async function handlerUsers(cmdName: string, ...args: string[]) {
  const users = await getAllUsers();
  for (const user of users) {
    let currentUser = readConfig().currentUserName;
    if (user.name === currentUser) {
      console.log(`* ${user.name} (current)`);
    } else {
      console.log(`* ${user.name}`);
    }
  }
}
