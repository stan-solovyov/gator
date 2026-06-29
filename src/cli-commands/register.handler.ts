import { setUser } from "../config.js";
import { createUser, getUserByName } from "../lib/db/queries/users.js";

export async function handlerRegister(cmdName: string, ...args: string[]) {
    if (args.length < 1) {
        console.error("Error: Username is required for registration.");
        process.exit(1);
    }

    const username = args[0];
    let existingUser = await getUserByName(username);
    if (existingUser) {
        process.exit(1);
    }

    const newUser = await createUser(username);
    setUser(username);
    console.log(`User '${username}' has been registered and logged in.`);
    console.log(newUser);
}