import { users } from "../../../schema/schema.js";
import { db } from "../index.js";
import { eq } from "drizzle-orm";


export async function createUser(name: string): Promise<User> {
  const [result] = await db.insert(users).values({ name: name }).returning();
  return result;
}

export async function getUserByName(name: string): Promise<User | undefined> {
  const user = await db.select().from(users).where(eq(users.name, name)).limit(1);
  return user[0];
}

export async function getUserById(id: string): Promise<User | undefined> {
  const user = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return user[0];
}

export async function clearUsers() {
  await db.delete(users).execute();
}

export async function getAllUsers(): Promise<User[]> {
  return await db.select().from(users);
}

export type User = typeof users.$inferSelect; // users is the table object in schema.ts