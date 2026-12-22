import { eq, sql } from 'drizzle-orm'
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

export const markFeedFetched = async (feedId: string) => {
  await db
    .update(feeds)
    .set({ lastFetchedAt: new Date(), updatedAt: new Date() })
    .where(eq(feeds.id, feedId))
}

export const getNextFeedToFetch = async (): Promise<Feed> => {
  const [result] = await db
    .select()
    .from(feeds)
    .orderBy(sql`${feeds.lastFetchedAt} NULLS FIRST`)
    .limit(1)

  return result
}
