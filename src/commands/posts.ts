import { getPostsForUser } from 'src/lib/db/queries/posts'
import { UserCommandHandler } from './middleware'

export const handlerBrowse: UserCommandHandler = async (cmdName, user, ...args) => {
  const potentialLimit = args[0] !== undefined ? Number(args[0]) : undefined
  if (potentialLimit !== undefined && (!Number.isInteger(potentialLimit) || potentialLimit <= 0)) {
    throw new Error('Limit must be a positive integer.')
  }

  const posts = await getPostsForUser(user.id, potentialLimit)
  if (!posts.length) {
    return console.log('No posts to list')
  }

  posts.forEach((post) => {
    console.log(`Title: ${post.title ?? 'Untitled'}`)
    console.log(`Published: ${post.publishedAt?.toLocaleString() ?? 'Unknown'}`)
    console.log(`Description: ${post.description ?? 'No description'}`)
    console.log(`URL: ${post.url}`)
    console.log('----------------------------------------')
  })
}
