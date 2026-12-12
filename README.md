# SolanaFeed

**The Solana ecosystem hub** — news, project discovery, token swapping, and DeFi comparisons in one place.

🌐 **Live at [solanafeed.com](https://www.solanafeed.com)**

📱 **Live on Solana Seeker** as an Android app in the Solana dApp Store. The wallet supports Mobile Wallet Adapter and one-tap Seeker Connect.

![SolanaFeed homepage, December 2026](docs/homepage.png)


---

## What It Does

SolanaFeed is a one-stop dashboard for anyone active in the Solana ecosystem — whether you're a developer tracking the space or a DeFi user managing assets.

- **News Feed** — Aggregated Solana ecosystem news, updated regularly
- **Project Discovery** — Browse and explore Solana projects across categories
- **Token Swapping** — Swap tokens directly via Jupiter integration
- **LST & Stablecoin Comparisons** — Compare liquid staking tokens and stablecoins side by side
- **RWAs** — Tokenized stocks available on Solana, plus a live RWA heatmap and token registry search (tokens.xyz)
- **AI Assistant** — A multi-model chat assistant grounded in the site's own data
- **Sector Rotation** — Which Solana sectors are gaining or losing share of market cap, week by week
- **Startup Discovery** — Early-stage Solana startups worth watching (`/discovery`)
- **Research** — In-house SolanaFeed articles on Solana news, upgrades and security incidents (`/news/<slug>`)
- **Learn** — Beginner guides, such as creating a wallet and wallet security (`/learn`)

---

## Solana Sector Rotation Map (new, Long Tail hackathon)

**Live: [solanafeed.com/rotation](https://www.solanafeed.com/rotation)** · Track: Analytics, Data & Media (CoinGecko API x Superteam)

**Data:** [CoinGecko API](https://www.coingecko.com/en/api) for market caps, plus GeckoTerminal onchain DEX volume and prices,
and [tokens.xyz](https://tokens.xyz) (Solana Foundation token registry) for the Solana share of tokenized stocks.

### What is new (built from Dec 1, 2026) and what existed before

SolanaFeed was already live before the hackathon. The Sector Rotation Map is a **new, separate feature** built on top of it.
Git shows the line exactly: the last commit before the hackathon is `3c83954` (Nov 30, 2026). Every commit after it,
starting with `e7b905c` (Dec 2, 2026), is hackathon work. See them with `git log 3c83954..HEAD`.

**New, built from Dec 1 (the hackathon entry)**

| What | Files |
|---|---|
| Sector Rotation page: headline, weekly note and archive, share chart, rotation map, table, live DEX volume, method note | `app/rotation/page.tsx` |
| Share image for X, drawn from live data | `app/rotation/opengraph-image.tsx` |
| Embeddable charts | `app/embed/rotation/page.tsx`, `app/components/EmbedCode.tsx` |
| Charts and UI pieces | `app/components/RotationChart.tsx`, `QuadrantMap.tsx`, `RotationHome.tsx`, `ShareRotation.tsx`, `TimeAgo.tsx`, `Attribution.tsx` |
| Wallet vs the market | `app/components/WalletSectors.tsx` |
| Data and math | `app/lib/rotation.ts`, `rotation-math.ts`, `rotation-note.ts`, `rotation-volume.ts`, `app/data/rotation-sectors.json` |
| Scripts | `scripts/rotation-sectors.mjs` (builds the sector list), `scripts/rotation-check.mts` (prints every number) |
| Docs | this README section, `.env.example`, `docs/` screenshots |

**Small changes to existing files, so the new page fits into the site**

- Homepage block for the rotation map (`app/page.tsx`), navbar link and hero button (`Navbar.tsx`, `Hero.tsx`, `Footer.tsx`)
- AI assistant also reads the rotation data (`app/lib/feed.ts`, `app/api/chat/route.ts`)
- Chart colors as CSS variables (`app/globals.css`), share-link domain (`app/layout.tsx`)
- Framing allowed only for `/embed/*` (`next.config.ts`), chat bubble hidden on embeds (`ChatWidget.tsx`)

**Existed before Dec 1 (not part of the entry)**

News feed, project directory, Startup Discovery, LST and stablecoin pages, the RWA pages and RWA heatmap, Jupiter swap,
wallet connect, and the AI assistant itself. The RWA heatmap also appears lower on the rotation page as related reading,
but it is older work and not part of this entry.

### Data sources

- **CoinGecko API** (Analyst plan): sector members, market cap history, and GeckoTerminal onchain DEX volume. This is the core of the page.
- **tokens.xyz** (Solana Foundation token registry): the Solana-only market cap of each tokenized stock, used to count only
  the part of xStocks and similar tokens that lives on Solana. Read when the sector list is built and saved in
  `app/data/rotation-sectors.json`, so the live page does not call it.

Seven Solana sectors (Meme, Liquid staking, DeFi, AI, DePIN, RWA and tokenized stocks, Gaming) and where money is moving between them.

**Who it's for:** Solana traders, researchers and newsletter writers who want a quick, honest answer to "where is money
rotating on Solana this week?" without building their own spreadsheet. It updates on its own, writes a short note every
week, and the charts can be shared on X or embedded in a newsletter.

![Share of market cap, 13 weeks](docs/rotation/share-chart.png)

**What's on the page**

- **Headline** written from the data with a template (no AI), e.g. "RWA and tokenized stocks gained 1.2 points of share this week."
- **Auto-written weekly note** (templates, no AI): biggest share gain and loss, the 4-week trend, the size of the whole basket,
  quadrant moves on the rotation map, and where 24h DEX volume is concentrated. An archive below the charts holds a note for
  every past week in the data. Code: `app/lib/rotation-note.ts`.
- **Share chart.** Each sector's share of the 7-sector total, weekly, 13 weeks. Hover or tap for exact values.
- **Rotation map.** Trend (gaining share over 4 weeks) against momentum (speeding up this week), with 10-day trails and a play button that replays 50 days. Sectors move through Improving, Leading, Weakening, Lagging.
- **Rotation table.** Share now, 1-week and 4-week change in share points, quadrant, 24h DEX volume, market cap.
- **Live DEX volume by sector.** 24h Solana DEX volume for the same coins, refreshed every 15 minutes.
- **Your wallet vs the market.** Connect a Solana wallet (Phantom, Solflare, Coinbase, Seeker) or paste any address,
  read-only, and see your tokens split across the 7 sectors next to the market's split, valued at live Solana onchain prices.
- **Share on X** with a share image drawn from live data, and **embeddable charts** (`/embed/rotation?chart=share|map&theme=dark|light`).
- Also on the homepage, and the site's AI assistant can answer "what's rotating on Solana?" from the same data.
- Every chart credits the data next to it, worded per the CoinGecko attribution guide (CoinGecko API for market caps, GeckoTerminal for DEX volume), and the page credits tokens.xyz for the Solana share of tokenized stocks.

![Rotation map](docs/rotation/rotation-map.png)

### How the CoinGecko API is used

All calls are server-side with the Analyst key, cached, and never made per page view.

| Endpoint | Used for | Cache |
|---|---|---|
| `/coins/categories/list` | Find category ids for each sector | build script |
| `/coins/markets?category=…` | Sector members: `solana-ecosystem` intersected with each sector category | build script |
| `/coins/{id}` | Home chain (`asset_platform_id`) and Solana mint (`platforms.solana`) | build script |
| `/coins/{id}/market_chart?days=92&interval=daily` | Daily market cap history for all 105 sector coins | 24 h |
| `/onchain/networks/solana/tokens/multi/{mints}` | Live 24h Solana DEX volume and onchain USD price per coin (GeckoTerminal data) | 15 min |
| `/key` | Check plan and rate limit during setup | manual |

Files: `scripts/rotation-sectors.mjs` (builds `app/data/rotation-sectors.json`), `app/lib/rotation.ts` (history),
`app/lib/rotation-math.ts` (weekly shares and quadrant math, pure functions), `app/lib/rotation-volume.ts` (DEX volume).

### Run it yourself (judges)

The rotation feature needs **only one API key**: a CoinGecko API key on the Analyst plan (the onchain DEX volume and price
endpoint needs it). The wallet view also needs a Solana RPC URL (see below). It still uses tokens.xyz data, but that data is already saved in the repo (see below), so you do not
need a tokens.xyz key to run it.

```bash
git clone https://github.com/EGait/solanafeed.git
cd solanafeed
npm install
cp .env.example .env.local      # then set COINGECKO_API_KEY=...
npm run build && npm start      # open http://localhost:3000/rotation
```

With only `COINGECKO_API_KEY` set, the rotation feature works: headline, weekly note and archive, share chart, rotation
map, table, live DEX volume, share image and embeds. We tested this by building with only `COINGECKO_API_KEY` set.

The **wallet view** also needs a Solana RPC URL in `NEXT_PUBLIC_HELIUS_RPC` (a free Helius key works). Without one it falls
back to Solana's public RPC, which often refuses token-balance lookups ("Access forbidden"), so set an RPC URL to try it.
Or try it on the live site: [solanafeed.com/rotation#wallet](https://www.solanafeed.com/rotation#wallet).

The other keys in `.env.example` are optional:

- `TOKENS_API_KEY` (tokens.xyz) is used in two places. It **rebuilds** the sector list with `scripts/rotation-sectors.mjs`:
  the Solana share of each tokenized stock comes from tokens.xyz and is saved in `app/data/rotation-sectors.json`, which is
  why the rotation feature does not call tokens.xyz live. It also powers the older RWA heatmap shown lower on the page
  (pre-hackathon work). Without the key, that heatmap shows "Live data isn't available right now".
- `GEMINI_API_KEY` / `OPENROUTER_API_KEY` power the AI assistant. Without them it cannot reply.
- `NEXT_PUBLIC_HELIUS_RPC` is the Solana RPC for the wallet view and swaps (see above).

To print the weekly table, quadrant positions and every weekly note in the terminal:

```bash
node --env-file=.env.local scripts/rotation-check.mts
```

### How Solana is used

- Every sector is built from Solana tokens only: coins must be in CoinGecko's Solana Ecosystem category **and** have
  Solana as their home chain. Multichain coins like LINK, which only have a copy on Solana, are left out.
- Tokenized stocks (xStocks etc.) live on many chains, so we count **only their Solana part**. The Solana market cap
  per mint comes from [tokens.xyz](https://tokens.xyz) (Solana Foundation registry), and the mint must be one the
  registry recognizes.
- DEX volume is Solana onchain trading only, looked up by each coin's Solana mint address.
- **Wallet view:** the user connects a Solana wallet (Solana wallet adapter, Mobile Wallet Adapter, Seeker) or pastes an
  address. The browser reads that wallet's SPL Token and Token-2022 accounts from Solana RPC (`getParsedTokenAccountsByOwner`),
  matches them to the sector coins by mint, and values them at GeckoTerminal's Solana onchain price. Read-only: nothing is
  signed, and the address is never sent to our server or to analytics.

### Method

1. Each sector is today's top 15 coins by market cap. A coin in two sectors counts once, in the first that applies
   (order: Meme, Liquid staking, DeFi, AI, DePIN, RWA, Gaming). SOL, stablecoins, and USD yield tokens are excluded.
2. Daily sector market cap = sum of its coins' market cap x their Solana share. Missing days count as 0.
3. Weekly value = average of 7 days. Share = sector / total of all 7 that week. Changes are in share points.
4. Rotation map: daily sector market cap is smoothed over 7 days. Trend = % change in share over 28 days.
   Momentum = change in trend over 7 days.
5. Known limits: the list uses today's top 15, so coins that died earlier in the window are not counted and new
   coins count as zero before launch. The Solana share of tokenized stocks is today's, applied to the whole window.

![Rotation table and live DEX volume](docs/rotation/table-volume.png)


---

## AI Assistant

A chat assistant available both as a hero search bar on the homepage and as a
floating widget site-wide. It answers questions about the site's content —
"what's trending," "compare the top LSTs," "what can I do here" — using the
site's real data rather than the model's general knowledge.

### Multi-provider architecture

The assistant supports multiple model providers behind a single API route.
Users pick a model from a dropdown; each reply is labeled with the model that
produced it.

- **Gemini** (`@google/genai`) — the grounded default, with the highest free-tier ceiling
- **OpenRouter** (OpenAI-compatible REST) — access to open models like Llama 3.3 70B

The two providers have entirely different request and response shapes. Rather
than branching throughout the app, each is wrapped in an adapter that normalizes
its output to a shared `{ reply, sources }` interface, so the frontend is
provider-agnostic:

```
app/lib/models.ts       — shared model registry (server + UI read from one source)
app/api/chat/route.ts   — provider adapters, grounding, rate limiting
app/lib/feed.ts         — builds the grounding context from site data
```

Adding a third provider means writing one adapter function and one registry
entry — no changes to the components.

### Grounding

Rather than duplicating data fetching, the assistant reuses the site's existing
`/api/news` route and imports the same hand-maintained data files that power the
LST, stablecoin, RWA, project, and guide pages. This guarantees the assistant
and the site can never disagree — there's one source of truth.

The context is assembled into labeled sections with per-section item caps and
truncated descriptions, keeping requests small enough to stay fast and within
free-tier limits even as the underlying datasets grow.

### Failure handling

Free-tier APIs are unreliable by nature, so the assistant is built to degrade
rather than break:

- **Feed fetch timeout** — a 4s `AbortController` cap on `/api/news`; on timeout
  the assistant still answers from static site data instead of hanging
- **Model delisting fallback** — OpenRouter rotates and removes free model IDs
  without notice, so requests include `openrouter/free` as an automatic fallback
- **Context caching** — grounding context is cached for 5 minutes rather than
  rebuilt per message
- **Rate limiting** — in-memory per-IP throttling to protect free-tier quota
- **Server-side keys** — all API keys live in route handlers; none are exposed
  to the client

### Guardrails

The system prompt enforces product constraints, not just tone:

- No financial advice, and no price predictions
- No guessing at live data it can't access — it declines and points to the
  relevant page instead of hallucinating figures
- Never requests seed phrases or private keys, and warns users not to share them

---

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Swap Integration**: Jupiter
- **AI**: Google Gemini + OpenRouter
- **Market data**: CoinGecko API (Analyst) incl. GeckoTerminal onchain data, Tokens.xyz
- **RPC**: Helius
- **Deployment**: Vercel

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment variables

Copy `.env.example` to `.env.local` in the project root and fill in your own keys:

```bash
cp .env.example .env.local
```

`COINGECKO_API_KEY` powers the Sector Rotation page and needs a paid plan (the onchain endpoints need Analyst).
`TOKENS_API_KEY` comes from [app.tokens.xyz](https://app.tokens.xyz). Only `NEXT_PUBLIC_*` values reach the browser.

To rebuild the sector list or check the numbers locally:

```bash
node --env-file=.env.local scripts/rotation-sectors.mjs   # rebuild app/data/rotation-sectors.json
node --env-file=.env.local scripts/rotation-check.mts     # print weekly shares and quadrant
```

Both AI keys are free to obtain — Gemini from
[Google AI Studio](https://aistudio.google.com), OpenRouter from
[openrouter.ai](https://openrouter.ai). Neither requires a credit card.

Note that `GEMINI_API_KEY` and `OPENROUTER_API_KEY` intentionally omit the
`NEXT_PUBLIC_` prefix so they stay server-side only.

---

## Project Structure

```
app/
├── api/
│   ├── chat/         # AI assistant endpoint (provider adapters + grounding)
│   ├── news/         # News aggregation endpoint
│   ├── rwa-live/     # Live stats for one tokenized stock (tokens.xyz)
│   ├── rwa-registry/ # RWA token registry (tokens.xyz)
│   ├── rwa-search/   # RWA token search (tokens.xyz)
│   ├── rwa-volume/   # RWA heatmap: curated RWA lists by volume (tokens.xyz)
│   ├── token-volume/ # Top Solana tokens by volume (GeckoTerminal)
│   └── code-activity/ # GitHub activity for listed projects
├── data/           # Hand-maintained datasets (LSTs, stablecoins, projects, RWAs, articles, guides)
├── lib/
│   ├── feed.ts     # Builds AI grounding context from site data
│   ├── rotation*.ts # Sector rotation: history, math, DEX volume
│   └── models.ts   # Shared model registry
├── news/           # News feed, plus one folder per in-house article
├── projects/       # Project discovery
├── discovery/      # Startup Discovery
├── learn/          # Beginner guides
├── about/, privacy/, license/, copyright/  # Site info pages
├── swap/           # Jupiter swap integration
├── lsts/           # Liquid staking token comparisons
├── stablecoins/    # Stablecoin comparisons
├── rwas/           # Tokenized stocks
├── rotation/       # Sector rotation map (+ share image)
├── embed/          # Embeddable charts (only path other sites may frame)
└── components/     # Shared UI components (incl. HeroChat, ChatWidget)
```

---

## Roadmap

- Live web search fallback for the assistant (Gemini grounding, pending billing)
- Stablecoin peg health tracking

Done: the assistant already reads live GeckoTerminal prices, 24h price changes and volume for top Solana tokens.

---

## Contributing

This is a solo project and is not open for outside contributions. Bug reports and feedback are welcome as GitHub issues.

---

## License

Copyright © 2026 SolanaFeed. All rights reserved.

The source is public so people can read it and judge it. It is not open source. You may not copy, reuse, or redistribute the code or content without written permission. Full terms: [solanafeed.com/license](https://www.solanafeed.com/license).
