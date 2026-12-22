import { and, eq, getTableColumns } from 'drizzle-orm'
import { db } from '..'
import { feedFollows, feeds, users } from '../schema'
import { getFeedByUrl } from './feeds'

export type FeedFollows = typeof feedFollows.$inferSelect

export const createFeedFollow = async (userId: string, feedId: string) => {
  const [newFeedFollow] = await db.insert(feedFollows).values({ userId, feedId }).returning()
  const [result] = await db
    .select({
      ...getTableColumns(feedFollows),
      userName: users.name,
      feedName: feeds.name,
    })
    .from(feedFollows)
    .innerJoin(users, eq(feedFollows.userId, users.id))
    .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
    .where(eq(feedFollows.id, newFeedFollow.id))
  return result
}

export const getFeedFollowsForUser = async (userId: string) => {
  const result = await db
    .select({ ...getTableColumns(feedFollows), feedName: feeds.name, userName: users.name })
    .from(feedFollows)
    .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
    .innerJoin(users, eq(feedFollows.userId, users.id))
    .where(eq(feedFollows.userId, userId))

  return result
}

export const deleteFeedFollows = async (userId: string, feedURL: string) => {
  const feed = await getFeedByUrl(feedURL)
  if (!feed) {
    throw new Error(`Feed "${feedURL}" not found.`)
  }

  return db
    .delete(feedFollows)
    .where(and(eq(feedFollows.userId, userId), eq(feedFollows.feedId, feed.id)))
    .returning()
}
