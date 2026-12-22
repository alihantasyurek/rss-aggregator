import { getFeedByUrl } from 'src/lib/db/queries/feeds'
import {
  createFeedFollow,
  deleteFeedFollows,
  getFeedFollowsForUser,
} from 'src/lib/db/queries/feedFollows'
import { UserCommandHandler } from './middleware'

export const handlerFollow: UserCommandHandler = async (cmdName, user, ...args) => {
  if (!args.length) {
    throw new Error(`${cmdName} needs url argument`)
  }
  const [url] = args

  //to make it throw if it's not a valid url
  new URL(url)

  const { id: userId } = user
  const feed = await getFeedByUrl(url)
  if (!feed) {
    throw new Error(`Feed not found: ${url}. Use addfeed first.`)
  }
  const result = await createFeedFollow(userId, feed.id)
  if (!result) {
    throw new Error('Failed to retrieve the newly created feed follow')
  }

  console.log(`Feed: ${result.feedName}`)
  console.log(`User: ${result.userName}`)
}

export const handlerFollowing: UserCommandHandler = async (cmdName, user, ...args) => {
  const { id: userId } = user
  const followedFeedFollows = await getFeedFollowsForUser(userId)
  if (!followedFeedFollows.length) {
    return console.log('You are not following any feeds yet.')
  }

  for (const followed of followedFeedFollows) {
    console.log(`Feed: ${followed.feedName}`)
    console.log(`User: ${followed.userName}`)
  }
}

export const handlerUnfollow: UserCommandHandler = async (cmdName, user, ...args) => {
  if (!args.length) {
    throw new Error(`${cmdName} needs url argument`)
  }
  const [url] = args

  //to make it throw if it's not a valid url
  new URL(url)

  await deleteFeedFollows(user.id, url)
}
