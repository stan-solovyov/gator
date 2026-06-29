import { feed_follows, posts } from "../../../schema/schema.js";
import { db } from "../index.js";
import { eq, desc } from "drizzle-orm";
import { User } from "./users.js";

export async function createPost(
  title: string,
  url: string,
  feedId: string,
  publishedAt: Date,
  description?: string,
): Promise<Post> {
  const post = {
    title,
    url,
    feed_id: feedId,
    description,
    published_at: publishedAt,
  };
  const existingPosts = await db.select().from(posts).where(eq(posts.url, url));
  if (existingPosts.length === 0) {
    return existingPosts[0];
  }
  const [result] = await db.insert(posts).values(post).returning();

  return result;
}

export async function getPostsForUser(user: User, limit: number): Promise<Post[]> {
  const postsForUser = await db
    .select({
      id: posts.id,
      title: posts.title,
      url: posts.url,
      description: posts.description,
      published_at: posts.published_at,
      feed_id: posts.feed_id,
      createdAt: posts.createdAt,
      updatedAt: posts.updatedAt,
    })
    .from(posts)
    .innerJoin(feed_follows, eq(feed_follows.feed_id, posts.feed_id))
    .where(eq(feed_follows.user_id, user.id))
    .orderBy(desc(posts.published_at))
    .limit(limit);

  return postsForUser;
}

export type Post = typeof posts.$inferSelect; // posts is the table object in schema.ts
