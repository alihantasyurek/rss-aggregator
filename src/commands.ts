import { setUser } from './config';
import { getUser } from './lib/db/queries/users';

export type CommandHandler = (
  cmdName: string,
  ...args: string[]
) => Promise<void>;
export type CommandsRegistry = Record<string, CommandHandler>;

export const registerCommand = (
  registry: CommandsRegistry,
  cmdName: string,
  handler: CommandHandler,
) => {
  registry[cmdName] = handler;
};

export const runCommand = async (
  registry: CommandsRegistry,
  cmdName: string,
  ...args: string[]
) => {
  if (!registry[cmdName]) {
    throw Error(`Unknown command: "${cmdName}"`);
  }
  await registry[cmdName](cmdName, ...args);
};

export const handlerLogin: CommandHandler = async (cmdName, ...args) => {
  if (!args.length) {
    throw new Error(`Please provide a username after ${cmdName} command`);
  }
  const user = await getUser(args[0]);
  if (!user) {
    throw new Error(`User "${args[0]}" does not exist. Please register first.`);
  }

  setUser(user.name);
  console.log(`${user.name} has been set`);
};
