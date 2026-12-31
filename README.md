# Founder House

The studio site: a website service for small Indian businesses, the products the studio runs, and guides. Live at <https://founderhouseventures.vercel.app>.

## Run it

Needs Node 24.

```bash
npm ci
npm run dev
```

Before pushing: `npm run lint && npm run typecheck && npm test && npm run build`. With the build running (`npx next start`), `npm run smoke -- http://localhost:3000 chrome` checks every page in a browser.

## Change something

| What | Where |
|---|---|
| A product, its stage or link | `src/data/ventures.ts`. Counts on the site follow from it. Open the link and confirm it is ours: short names on vercel.app can belong to others |
| Price, offer link, contact address | `src/lib/site.ts`, and the price line in `public/preview.html` |
| Guides | `content/guides.json` |
| Page title, description, canonical | `page()` in `src/lib/site.ts` |
| Trades, card lines, the five people and ready texts (`/cards`, `/four`) | `src/data/trades.ts` |
| Share images | `public/og.png`, `public/og-four*.png` (one for each score) |

`public/preview.html` is the concept page linked from outreach mail. It is not indexed and only shows a client's own details when the link carries a valid signature.

## Jobs

- **Verify**: all checks on every push and pull request.
- **Weekly guide**: writes one guide, checks and builds it, then publishes. Skips without the `AETHER_API_KEY` secret.
- **Uptime**: checks every product link every six hours. A failed run is mailed by GitHub to whoever last changed the schedule.

## Release and roll back

The Vercel build runs lint, types and tests first, so a failing commit never replaces the live site. To see what is live, run `vercel inspect founderhouseventures.vercel.app`. To go back, run `vercel rollback`: the free plan can only return to the deployment just before the live one. Then revert the commit on `main`. After a rollback new builds do not go live by themselves, so run `vercel promote <deployment URL>` on the build of the revert.
