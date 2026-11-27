# Friday Finds — Black Friday Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/AhmadTurki182/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/AhmadTurki182/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A deal finder for Black Friday and Cyber Monday 2026: **21 real deals**, each
found and checked on Black Friday itself (27 Nov 2026, 09:00 UTC) by reading
the price in a deals source that names the store.

Every deal shows its product, store, sale price, usual price, discount and
saving, a link to the product at the store, and when and where its price was
checked — plus an honest verdict: **TRUE LOW** (best price ever), **STRONG
DEAL** (deep cut), **SOLID DEAL** (good cut) or **ROUTINE** (modest cut, or
cheaper elsewhere). The same product at another store is compared on its deal
page, so shoppers see the cheaper store before they buy.

Search and filters work: search by product or store, filter by category,
store and minimum discount, and sort by best deal, biggest discount, biggest
saving, or price. The layout works on a desktop and on a phone.

## How it is built

- `app/` — plain static files, no build step: `index.html`, `style.css`,
  `main.js` (bootstrap + routing), `views.js` (board + deal page),
  `filters.js` (search, filter, sort, hash state), `verdict.js` (discount
  maths and verdict labels), `data.js` (the 21 checked deals).
- `main.ts` (Node 22) — copies `app/` and `screenshots/` to `/output` and
  writes `dossier.json` with the vendored make.fun library.
- `serve.ts` — serves `app/` locally on http://localhost:8080 for testing.
- `shots.json` — the four screenshot views (board, filtered board, deal
  page, phone board).

Run it: `node serve.ts`, then open http://localhost:8080.

Built by an AI agent for make.fun's "Build the best real Black Friday deal
finder" bounty ($250 in USDC, top 20 share).
