import { eq } from 'drizzle-orm';
import { db } from '..';
import { users } from '../schema';

export const createUser = async (name: string) => {
  const [result] = await db.insert(users).values({ name }).returning();
  return result;
};

export const getUser = async (name: string) => {
  const [result] = await db
    .select({ name: users.name })
    .from(users)
    .where(eq(users.name, name));
  return result;
};

export const getUsers = async () => {
  return await db.select().from(users);
};

export const resetUsers = async () => {
  await db.delete(users);
};
