import {
  getFeedFollowsForUser,
} from "../lib/db/queries/feed_follows.js";
import process from "process";
import { User } from "../lib/db/queries/users.js";

export async function handlerFollowing(cmdName: string, user: User, ...args: string[]) {
  if (args.length > 1) {
    console.error("Usage: following");
    process.exit(1);
  }

  const feedFollows = await getFeedFollowsForUser(user!.id);
  feedFollows.forEach((follow) => {
    console.log(`${follow.feedName}`);
  });
}
