import { feeds } from "../../../schema/schema.js";
import { db } from "../index.js";
import { eq, sql } from "drizzle-orm";

export async function createFeed(name: string, url: string, userId: string): Promise<Feed> {
  const [result] = await db.insert(feeds).values({ name, url, user_id: userId }).returning();
  return result;
}

export async function getFeedByName(name: string): Promise<Feed | undefined> {
  const feed = await db.select().from(feeds).where(eq(feeds.name, name)).limit(1);
  return feed[0];
}

export async function getAllFeeds(): Promise<Feed[]> {
  return await db.select().from(feeds);
}

export async function markFeedFetched(feedId: string): Promise<void> {
  await db.update(feeds).set({ last_fetched_at: new Date(), updatedAt: new Date() }).where(eq(feeds.id, feedId));
}

export async function getNextFeedToFetch(): Promise<Feed> {
  const feed = await db.select().from(feeds).orderBy(sql`last_fetched_at ASC NULLS FIRST`).limit(1);
  return feed[0];
}

export type Feed = typeof feeds.$inferSelect; // feeds is the table object in schema.ts