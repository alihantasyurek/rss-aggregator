import { setUser } from './config';

type CommandHandler = (cmdName: string, ...args: string[]) => void;
export type CommandsRegistry = Record<string, CommandHandler>;

const getCommands = (): CommandsRegistry => {
  return {
    login: handlerLogin,
  };
};

export const registerCommand = (
  registry: CommandsRegistry,
  cmdName: string,
  handler: CommandHandler,
) => {
  registry[cmdName] = handler;
};

export const runCommand = (
  registry: CommandsRegistry,
  cmdName: string,
  ...args: string[]
) => {
  if (!registry[cmdName]) {
    throw Error(`Unknown command: "${cmdName}"`);
  }
  registry[cmdName](cmdName, ...args);
};

export const handlerLogin: CommandHandler = (cmdName, ...args) => {
  if (!args.length) {
    throw new Error('Please provide a username after login command');
  }
  setUser(args[0]);
  console.log('User has been set');
};
