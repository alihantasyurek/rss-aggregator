import type { CommandHandler } from 'src/commands';
import { readConfig, setUser } from 'src/config';
import {
  createUser,
  getUser,
  getUsers,
  resetUsers,
} from 'src/lib/db/queries/users';

export const handlerRegister: CommandHandler = async (cmdName, ...args) => {
  if (!args.length) {
    throw new Error(`Please provide a username after ${cmdName} command`);
  }
  const username = args[0];
  const { name } = await createUser(username);
  setUser(name);
  console.log(`User "${name}" successfully created`);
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

export const handlerReset: CommandHandler = async (cmdName, ...args) => {
  await resetUsers();
  console.log('All users have been successfully deleted.');
};

export const handlerUsers: CommandHandler = async (cmdName, ...args) => {
  const users = await getUsers();
  if (!users) {
    return console.error('No users yet!');
  }

  users.forEach(async ({ name }) => {
    if (readConfig().currentUserName === name) {
      console.log(`* ${name} (current)`);
    } else {
      console.log(`* ${name}`);
    }
  });
};
