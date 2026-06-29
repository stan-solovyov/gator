import { createFeedFollow } from "../lib/db/queries/feed_follows.js";
import { createFeed, Feed } from "../lib/db/queries/feeds.js";
import { User } from "../lib/db/queries/users.js";
import process from "process";

export async function handlerAddfeed(cmdName: string, user: User, ...args: string[]) {
    if (args.length < 2) {
        console.error("Usage: addfeed <name> <url>");
        process.exit(1);
    }

    const name = args[0];
    const url = args[1];
    const createdFeed = await createFeed(name, url, user!.id);
    await createFeedFollow(user!.id, createdFeed.id);
    printFeed(createdFeed, user!);
}

function printFeed(feed: Feed, user: User) {
    console.log(`Feed: ${feed.name}`);
    console.log(`Created by: ${user.name}`);
 }