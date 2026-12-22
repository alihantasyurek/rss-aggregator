import { eq } from 'drizzle-orm'
import { db } from '..'
import { users } from '../schema'

export type User = typeof users.$inferSelect // feeds is the table object in schema.ts

export const createUser = async (name: string) => {
  const [result] = await db.insert(users).values({ name }).returning()
  return result
}

export const getUser = async (name: string) => {
  const [result] = await db
    .select({ name: users.name, id: users.id })
    .from(users)
    .where(eq(users.name, name))
  return result
}

export const getUserById = async (userId: string): Promise<User> => {
  const [result] = await db.select().from(users).where(eq(users.id, userId))
  return result
}

export const getUsers = async () => {
  return await db.select().from(users)
}

export const getUserId = async (name: string) => {
  const [result] = await db.select({ id: users.id }).from(users).where(eq(users.name, name))
  return result
}

export const resetUsers = async () => {
  await db.delete(users)
}
