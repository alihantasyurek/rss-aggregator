import { CommandHandler } from 'src/commands'
import { readConfig } from 'src/config'
import { getUserId } from 'src/lib/db/queries/users'
import { getFeedByUrl } from 'src/lib/db/queries/feeds'
import { createFeedFollow, getFeedFollowsForUser } from 'src/lib/db/queries/feedFollows'

export const handlerFollow: CommandHandler = async (cmdName: string, ...args: string[]) => {
  if (!args.length) {
    throw new Error(`${cmdName} needs url argument`)
  }
  const [url] = args

  //to make it throw if it's not a valid url
  new URL(url)
  const currentUserName = readConfig().currentUserName
  const { id: userId } = await getUserId(currentUserName)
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

export const handlerFollowing: CommandHandler = async (cmdName: string, ...args: string[]) => {
  const currentUserName = readConfig().currentUserName
  const { id: userId } = await getUserId(currentUserName)
  const followedFeedFollows = await getFeedFollowsForUser(userId)
  if (!followedFeedFollows.length) {
    return console.log('You are not following any feeds yet.')
  }

  for (const followed of followedFeedFollows) {
    console.log(`Feed: ${followed.feedName}`)
    console.log(`User: ${followed.userName}`)
  }
}
