import { CommandsRegistry, registerCommand, runCommand } from './commands'
import { argv } from 'node:process'
import { handlerLogin, handlerRegister, handlerReset, handlerUsers } from './commands/users'
import { handlerAgg } from './commands/agg'
import { handlerAddFeed, handlerFeeds } from './commands/feeds'
import { handlerFollow, handlerFollowing, handlerUnfollow } from './commands/feedFollows'
import { middlewareLoggedIn } from './commands/middleware'
import { handlerBrowse } from './commands/posts'

async function main() {
  try {
    const commandsRegistry: CommandsRegistry = {}
    registerCommand(commandsRegistry, 'login', handlerLogin)
    registerCommand(commandsRegistry, 'register', handlerRegister)
    registerCommand(commandsRegistry, 'reset', handlerReset)
    registerCommand(commandsRegistry, 'users', handlerUsers)
    registerCommand(commandsRegistry, 'agg', handlerAgg)
    registerCommand(commandsRegistry, 'addfeed', middlewareLoggedIn(handlerAddFeed))
    registerCommand(commandsRegistry, 'feeds', handlerFeeds)
    registerCommand(commandsRegistry, 'follow', middlewareLoggedIn(handlerFollow))
    registerCommand(commandsRegistry, 'following', middlewareLoggedIn(handlerFollowing))
    registerCommand(commandsRegistry, 'unfollow', middlewareLoggedIn(handlerUnfollow))
    registerCommand(commandsRegistry, 'browse', middlewareLoggedIn(handlerBrowse))

    const [cmdName, ...args] = argv.slice(2)
    if (!cmdName) {
      throw new Error('No command provided. Please specify a command.')
    }
    await runCommand(commandsRegistry, cmdName, ...args)
    process.exit(0)
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error(err.message)
    }
    process.exit(1)
  }
}

void main()
