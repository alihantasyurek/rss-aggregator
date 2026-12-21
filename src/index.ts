import {
  CommandsRegistry,
  handlerLogin,
  registerCommand,
  runCommand,
} from './commands';
import { argv } from 'node:process';

function main() {
  try {
    const commandsRegistry: CommandsRegistry = {};
    registerCommand(commandsRegistry, 'login', handlerLogin);
    const [cmdName, ...args] = argv.slice(2);
    if (!cmdName) {
      throw new Error('No command provided. Please specify a command.');
    }
    runCommand(commandsRegistry, cmdName, ...args);
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error(err.message);
      process.exit(1);
    }
  }
}

main();
