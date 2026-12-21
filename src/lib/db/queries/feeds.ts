import { eq } from 'drizzle-orm'
import { db } from '..'
import { feeds } from '../schema'

export type Feed = typeof feeds.$inferSelect // feeds is the table object in schema.ts

export const createFeed = async (name: string, url: string, userId: string) => {
  const [result] = await db.insert(feeds).values({ name, url, userId }).returning()
  return result
}

export const getFeeds = async (): Promise<Feed[]> => {
  return await db.select().from(feeds)
}

export const getFeedByUrl = async (url: string): Promise<Feed | undefined> => {
  const [result] = await db.select().from(feeds).where(eq(feeds.url, url))
  return result
}
