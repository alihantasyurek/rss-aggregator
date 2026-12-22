import { CommandHandler } from 'src/commands'
import { scrapeFeeds } from 'src/rss'

export const handlerAgg: CommandHandler = async (cmdName, ...args) => {
  if (!args.length) {
    throw new Error('Usage: agg <time_between_reqs>')
  }
  const [durationStr] = args
  const timeBetweenRequests = parseDuration(durationStr)

  console.log(`Collecting feeds every ${durationStr}`)

  scrapeFeeds().catch(console.error)

  const interval = setInterval(() => {
    scrapeFeeds().catch(console.error)
  }, timeBetweenRequests)

  await new Promise<void>((resolve) => {
    process.on('SIGINT', () => {
      console.log('Shutting down feed aggregator...')
      clearInterval(interval)
      resolve()
    })
  })
}

const parseDuration = (durationStr: string): number => {
  const regex = /^(\d+)(ms|s|m|h)$/
  const match = durationStr.match(regex)

  if (!match) {
    throw new Error('<time_between_reqs> is in the wrong format')
  }

  const value = Number(match[1])
  const unit = match[2]

  switch (unit) {
    case 'ms':
      return value
    case 's':
      return value * 1000
    case 'm':
      return value * 60 * 1000
    case 'h':
      return value * 60 * 60 * 1000
    default:
      throw new Error('Invalid duration unit')
  }
}
