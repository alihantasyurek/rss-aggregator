# RSS Aggregator

A command-line RSS feed aggregator built with TypeScript as part of the [Boot.dev](https://www.boot.dev/) backend development course.

Follow RSS feeds, automatically collect posts, and browse the latest articles from your terminal.

## Requirements

- Node.js
- npm
- PostgreSQL

## Setup

Clone the repository and install the dependencies:

```bash
git clone https://github.com/alihantasyurek/rss-aggregator.git
cd rss-aggregator
npm install
```

Create a PostgreSQL database:

```sql
CREATE DATABASE gator;
```

Create a `.gatorconfig.json` file in your home directory (`~/.gatorconfig.json`):

```json
{
  "db_url": "postgres://username:password@localhost:5432/gator",
  "current_user_name": ""
}
```

Replace the database credentials with your own.

Apply the database migrations:

```bash
npx drizzle-kit migrate
```

## Usage

Register a user:

```bash
npm run start register alice
```

Add some RSS feeds:

```bash
npm run start addfeed "Hacker News" "https://news.ycombinator.com/rss"
npm run start addfeed "TechCrunch" "https://techcrunch.com/feed/"
```

Start collecting posts:

```bash
npm run start agg 1m
```

The aggregator fetches feeds at the specified interval and stores their posts in the database. Duplicate posts are skipped.

While the aggregator is running, open another terminal to browse the latest posts:

```bash
npm run start browse 5
```

Press `Ctrl+C` to stop the aggregator. Avoid using very short intervals to prevent sending excessive requests to RSS providers.

## Commands

All commands are prefixed with `npm run start`.

| Command                | Description                         |
| ---------------------- | ----------------------------------- |
| `register <name>`      | Register a new user                 |
| `login <name>`         | Switch to an existing user          |
| `users`                | List all users                      |
| `addfeed <name> <url>` | Add and follow an RSS feed          |
| `feeds`                | List all available feeds            |
| `follow <url>`         | Follow an existing feed             |
| `unfollow <url>`       | Unfollow a feed                     |
| `following`            | List followed feeds                 |
| `agg <duration>`       | Start collecting posts              |
| `browse [limit]`       | Browse recent posts (defaults to 2) |

## Tech Stack

- TypeScript
- Node.js
- PostgreSQL
- Drizzle ORM
- fast-xml-parser
