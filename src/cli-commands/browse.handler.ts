import { getPostsForUser } from "../lib/db/queries/posts.js";
import { User } from "../lib/db/queries/users.js";

export async function handlerBrowse(cmdName: string, user: User, ...args: string[]) {
  if (args.length > 1) {
    console.error("Usage: browse");
    process.exit(1);
  }

  const limit = args.length === 1 ? parseInt(args[0], 10) : 2;
  const posts = await getPostsForUser(user, limit);
  console.log(`Posts for user ${user.name}:`);
  posts.forEach((post) => {
    console.log(`- ${post.title} (${post.url})`);
  });
}