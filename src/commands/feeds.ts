import { CommandHandler } from 'src/commands'
import { readConfig } from 'src/config'
import { createFeedFollow } from 'src/lib/db/queries/feedFollows'
import { createFeed, Feed, getFeeds } from 'src/lib/db/queries/feeds'
import { getUserById, getUserId, User } from 'src/lib/db/queries/users'

export const handlerAddFeed: CommandHandler = async (cmdName, ...args) => {
  const [name, url] = args
  if (typeof name !== 'string' || typeof url !== 'string') {
    throw new Error(`name and url must be provided after the ${cmdName} command`)
  }
  // To check if url is a valid url if not this will throw
  new URL(url)

  const currentUserName = readConfig().currentUserName
  const { id: userId } = await getUserId(currentUserName)

  const feed = await createFeed(name, url, userId)
  if (!feed) {
    throw new Error('Failed to retrieve the newly created feed')
  }

  const feedFollow = await createFeedFollow(userId, feed.id)
  if (!feedFollow) {
    throw new Error('Failed to retrieve the newly created feed follow')
  }
  console.log(`USER: ${feedFollow.userName}`)
  console.log(`FEED: ${feedFollow.feedName}`)
}

const printFeed = (feed: Feed, user: User): void => {
  console.log(`ID: ${feed.id}`)
  console.log(`Created at: ${feed.createdAt.toLocaleString()}`)
  console.log(`Updated at: ${feed.updatedAt.toLocaleString()}`)
  console.log(`Name: ${feed.name}`)
  console.log(`URL: ${feed.url}`)
  console.log(`User: ${user.name}\n\n`)
}

export const handlerFeeds: CommandHandler = async (cmdName, ...args) => {
  const feeds = await getFeeds()
  if (!feeds.length) {
    return console.log('No feeds exist yet use addfeed command first')
  }

  for (const feed of feeds) {
    const user = await getUserById(feed.userId)
    printFeed(feed, user)
  }
}
