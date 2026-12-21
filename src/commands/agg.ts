import { CommandHandler } from 'src/commands';
import { fetchFeed } from 'src/rss';

export const handlerAgg: CommandHandler = async (cmdName, ...args) => {
  const content = await fetchFeed('https://www.wagslane.dev/index.xml');
  console.log(JSON.stringify(content));
};
