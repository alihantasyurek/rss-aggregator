import { XMLParser } from 'fast-xml-parser';

type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

export const fetchFeed = async (feedURL: string): Promise<RSSFeed> => {
  const resp = await fetch(feedURL, {
    method: 'GET',
    headers: {
      'User-Agent': 'gator',
    },
  });

  if (!resp.ok) {
    throw new Error(
      `Failed to fetch RSS feed from ${feedURL}: HTTP ${resp.status}`,
    );
  }

  const rawXml = await resp.text();
  const parser = new XMLParser({ processEntities: false });
  const parsedXml = parser.parse(rawXml);
  const rssChannel = parsedXml.rss?.channel;

  if (!rssChannel) {
    throw new Error('Invalid RSS feed: missing channel');
  }
  const { title, link, description, item } = rssChannel;
  if (
    typeof title !== 'string' ||
    typeof link !== 'string' ||
    typeof description !== 'string'
  ) {
    throw new Error(
      'Invalid RSS feed: missing or invalid channel metadata (title, link, or description)',
    );
  }

  //making sure items are always an array
  const items = !item ? [] : Array.isArray(item) ? item : [item];
  const validItems: RSSItem[] = [];

  items.forEach((item) => {
    if (!item || typeof item !== 'object') {
      return;
    }
    const { title, link, description, pubDate } = item;
    if (
      typeof title !== 'string' ||
      typeof link !== 'string' ||
      typeof description !== 'string' ||
      typeof pubDate !== 'string'
    ) {
      return;
    }
    validItems.push({ title, link, description, pubDate });
  });

  return {
    channel: {
      title,
      link,
      description,
      item: validItems,
    },
  };
};
