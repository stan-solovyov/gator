import process from "process";
import { readConfig } from "../../../config.js";
import { feed_follows, feeds, users } from "../../../schema/schema.js";
import { db } from "../index.js";
import { and, eq } from "drizzle-orm";
import { getUserByName } from "./users.js";

export async function createFeedFollow(
  userId: string,
  feedId: string,
): Promise<FeedFollowWithDetails[]> {
  const [result] = await db
    .insert(feed_follows)
    .values({ user_id: userId, feed_id: feedId })
    .returning();
  const feedFollow: FeedFollowWithDetails[] = await db
    .select({
      id: feed_follows.id,
      createdAt: feed_follows.createdAt,
      updatedAt: feed_follows.updatedAt,
      userName: users.name,
      feedName: feeds.name,
    })
    .from(feed_follows)
    .innerJoin(users, eq(feed_follows.user_id, users.id))
    .innerJoin(feeds, eq(feed_follows.feed_id, feeds.id));

  return feedFollow;
}

export async function follow(url: string) {
  let currentUserName = readConfig().currentUserName;
  const user = await getUserByName(currentUserName);
  if (!user) {
    console.error(`User ${currentUserName} not found`);
    process.exit(1);
  }
  const feed = await db.select().from(feeds).where(eq(feeds.url, url)).limit(1);
  const feedFollow = await createFeedFollow(user!.id, feed[0].id);
  console.log(`User ${currentUserName}`);
  console.log(`Followed feed: ${feed[0].name}`);
}

export async function getFeedFollowsForUser(
  userId: string,
): Promise<FeedFollowWithDetails[]> {
  const feedFollows: FeedFollowWithDetails[] = await db
    .select({
      id: feed_follows.id,
      createdAt: feed_follows.createdAt,
      updatedAt: feed_follows.updatedAt,
      userName: users.name,
      feedName: feeds.name,
    })
    .from(feed_follows)
    .innerJoin(users, eq(feed_follows.user_id, users.id))
    .innerJoin(feeds, eq(feed_follows.feed_id, feeds.id))
    .where(eq(feed_follows.user_id, userId));

  return feedFollows;
}

export async function unfollow(url: string, userId: string) {
  const feed = await db.select().from(feeds).where(eq(feeds.url, url)).limit(1);
  if (feed.length === 0) {
    console.error(`Feed with URL ${url} not found`);
    process.exit(1);
  }
  
  await db.delete(feed_follows).where(and(
    eq(feed_follows.user_id, userId),
    eq(feed_follows.feed_id, feed[0].id),
  ));
}

export type FeedFollow = typeof feed_follows.$inferSelect;
export type FeedFollowWithDetails = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  userName: string;
  feedName: string;
};
