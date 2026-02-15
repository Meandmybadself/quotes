# Quotes API

> "The best way to predict the future is to create it." — Abraham Lincoln (probably)

A dead-simple API that serves up a random quote every time you ask. No auth. No rate limits. No GraphQL. Just vibes and wisdom.

**1,936 quotes.** One endpoint. Zero excuses not to ship something inspirational.

## Usage

```bash
curl https://quotes.meandmybadself.com
```

That's it. That's the docs.

### Response

```json
{
  "author": "Napoleon Hill",
  "text": "Your big opportunity may be right where you are now."
}
```

Hit it again. Different quote. It's like a fortune cookie that never runs out.

## Development

```bash
npm install
npm run dev
```

Local server fires up at `http://localhost:8787`. Refresh to your heart's content.

## Deployment

```bash
npm run deploy
```

Ships to Cloudflare Workers at [quotes.meandmybadself.com](https://quotes.meandmybadself.com). Runs on the edge. Globally distributed wisdom in under 50ms.

## Tech Stack

- **Runtime:** Cloudflare Workers
- **Database:** A JSON file (fight me)
- **Framework:** None
- **Dependencies:** Also none
- **Lines of code:** 13

## Contributing

Got a quote? Open a PR. Add it to `quotes.json`. That's the whole process.

Please no:
- "Live, Laugh, Love"
- Anything misattributed to Einstein that's actually from a 2009 Tumblr post
- Song lyrics (we can't afford the licensing)
