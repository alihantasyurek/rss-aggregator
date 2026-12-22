import { and, desc, eq, getTableColumns, sql } from 'drizzle-orm'
import { db } from '..'
import { feedFollows, posts } from '../schema'

type Posts = typeof posts.$inferSelect

type CreatePostInput = {
  url: string
  feedId: string
  title?: string
  description?: string
  publishedAt?: Date
}

export const createPost = async (input: CreatePostInput) => {
  const [result] = await db
    .insert(posts)
    .values(input)
    .onConflictDoNothing({ target: posts.url })
    .returning()
  return result
}

export const getPostsForUser = async (userId: string, limit: number = 2): Promise<Posts[]> => {
  const query = db
    .select(getTableColumns(posts))
    .from(posts)
    .innerJoin(
      feedFollows,
      and(eq(feedFollows.feedId, posts.feedId), eq(feedFollows.userId, userId)),
    )
    .orderBy(sql`${posts.publishedAt} DESC NULLS LAST`)
    .limit(limit)

  return query
}
