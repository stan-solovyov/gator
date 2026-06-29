import { createFeedFollow, unfollow } from "../lib/db/queries/feed_follows.js";
import { createFeed, Feed } from "../lib/db/queries/feeds.js";
import { User } from "../lib/db/queries/users.js";
import process from "process";

export async function handlerUnfollow(cmdName: string, user: User, ...args: string[]) {
    if (args.length !== 1) {
        console.error("Usage: unfollow <url>");
        process.exit(1);
    }

    const url = args[0];
    await unfollow(url, user!.id);
}