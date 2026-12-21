import { db } from '..'
import { feeds } from '../schema'

export type Feed = typeof feeds.$inferSelect // feeds is the table object in schema.ts

export const createFeed = async (name: string, url: string, userId: string) => {
  return await db.insert(feeds).values({ name, url, userId })
}

export const getFeeds = async (): Promise<Feed[]> => {
  return await db.select().from(feeds)
}
