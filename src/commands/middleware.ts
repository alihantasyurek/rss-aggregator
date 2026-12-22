import { CommandHandler } from 'src/commands'
import { readConfig } from 'src/config'
import { getUser, getUserById, User } from 'src/lib/db/queries/users'

export type UserCommandHandler = (cmdName: string, user: User, ...args: string[]) => Promise<void>
type MiddlewareLoggedIn = (handler: UserCommandHandler) => CommandHandler

export const middlewareLoggedIn: MiddlewareLoggedIn = (
  handler: UserCommandHandler,
): CommandHandler => {
  return async (cmdName: string, ...args: string[]) => {
    const currentUserName = readConfig().currentUserName
    const userSummary = await getUser(currentUserName)
    if (!userSummary?.id) {
      throw new Error(`User "${currentUserName}" has no valid ID.`)
    }
    const user = await getUserById(userSummary.id)
    if (!user) {
      throw new Error(`User with ID "${userSummary.id}" not found.`)
    }

    return handler(cmdName, user, ...args)
  }
}
