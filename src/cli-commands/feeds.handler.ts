import { getAllFeeds } from "../lib/db/queries/feeds.js";
import { getUserById } from "../lib/db/queries/users.js";
import process from "process";

export async function handlerFeeds(cmdName: string, ...args: string[]) {
  if (args.length > 0) {
    console.error("Usage: feeds");
    process.exit(1);
  }

  const feeds = await getAllFeeds();
  for (const feed of feeds) {
    const user = await getUserById(feed.user_id);
    if (user) {
      console.log(`Feed: ${feed.name}`);
      console.log(`URL: ${feed.url}`);
      console.log(`Created by: ${user.name}`);
    }
  }
}
