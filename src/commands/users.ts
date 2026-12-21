import type { CommandHandler } from 'src/commands';
import { setUser } from 'src/config';
import { createUser } from 'src/lib/db/queries/users';

export const handlerRegister: CommandHandler = async (cmdName, ...args) => {
  if (!args.length) {
    throw new Error(`Please provide a username after ${cmdName} command`);
  }
  const username = args[0];
  const { name } = await createUser(username);
  setUser(name);
  console.log(`User "${name}" successfully created`);
};
