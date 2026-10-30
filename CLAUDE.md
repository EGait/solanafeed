# SolanaFeed

Live site: solanafeed.com. A Solana ecosystem hub: news, project directory, LSTs, stablecoins,
RWAs, Learn guides, Jupiter swap, and an AI chat bot. Owner: E (Erin). Solo project.

## Stack
Next.js App Router, TypeScript, Tailwind. Deployed on Vercel from GitHub (main branch deploys live).
The structure below came from a chat history. Verify it against the real repo before relying on it.

## Layout (verify)
- app/page.tsx (Navbar, Hero, FeaturedResearch, TopTokensTable, ProjectList, NewsFeed, Footer)
- app/components/ (Navbar, Hero, FeaturedResearch, TopTokensTable, WalletProvider, WalletProviderWrapper, JupiterSwap, QuickSwap, ...)
- app/data/ (ownArticles.ts, articles.ts, lsts.ts, stablecoins.ts, projects.ts, rwas.ts, guides.ts)
- app/lib/ (geckoterminal.ts, feed.ts, models.ts)
- app/api/ (news, token-volume, chat)
- app/news/<slug>/page.tsx for each own article, app/rwas, app/learn

## Design rules (match exactly)
- Page background bg-[#0a0a0f]. Gold #C9A84C is always an inline style, never a Tailwind class.
- Grays are Tailwind classes (text-gray-400 body, text-gray-500 muted, text-gray-600 meta).
- Borders and cards: rgba(201,168,76,0.2) border, rgba(201,168,76,0.04) background.
- Article page skeleton: copy an existing app/news/<slug>/page.tsx. Back button, eyebrow
  "SolanaFeed Research", h1, date line with "Written by SolanaFeed", metrics box, sections, disclaimer.
- Cover images: 1200x630 jpg in /public, named <slug>-deepdive.jpg.
- Prose rules: no em dashes, short sentences, no run ons. Never give financial advice.

## Working rules
1. Work on a branch. Never push to main without E approving the diff.
2. Run the build and lint before saying anything is done. Fix errors.
3. Never commit secrets. .env.local must stay gitignored. Never print key values.
4. TOKENS_API_KEY is server only. Never prefix it with NEXT_PUBLIC.
5. Any token mint address on the site must be verified. Never invent or retype one.
6. Tokenized securities: link out to Jupiter, never host the swap or trade in our own UI.
7. When merging files from handoff/, diff against the existing file first. Merge, do not blindly overwrite.
8. Keep summaries short and plain. E reads on a phone. Explain jargon. Ask before large changes.

## Tasks, in order (drafts live in handoff/)

### 1. Wallet connect and Seeker Connect
Problem: on a Solana Seeker in Chrome, the old "Mobile Wallet Adapter" option showed "webpage not available".
- Replace the old SolanaMobileWalletAdapter with registerMwa from @solana-mobile/wallet-standard-mobile.
- Add registerSeekerConnect from @solana-mobile/seeker-connect-wallet-standard.
- Keep Phantom, Solflare, Coinbase adapters. Do not remove them.
- Draft: handoff/wallet/WalletProvider.tsx. Destination: app/components/WalletProvider.tsx.
- Install: npm install @solana-mobile/wallet-standard-mobile @solana-mobile/seeker-connect-wallet-standard @wallet-standard/app @wallet-standard/features
- Seeker Connect needs env NEXT_PUBLIC_SEEKER_RELAY_DOMAIN. E gets it from the Seeker Connect quickstart
  on docs.solanamobile.com after agreeing to Solana Mobile's relay terms. If unset, code skips it. Do not guess it.
- Registration must run in the browser only. WalletProviderWrapper already loads this with ssr:false.
- Needs a test on a real Seeker. Tell E what to check.

### 2. Tokens API (Solana Foundation, api.tokens.xyz)
Same host and x-api-key header for v1 and v2. Docs: docs.tokens.xyz/v1, /v2, /registry/endpoints.
Needs TOKENS_API_KEY (E creates it at app.tokens.xyz, adds to .env.local and Vercel).
Destinations (rename on copy):
- handoff/tokens/tokens.ts -> app/lib/tokens.ts
- handoff/tokens/rwa-live-route.ts -> app/api/rwa-live/route.ts
- handoff/tokens/rwa-registry-route.ts -> app/api/rwa-registry/route.ts
- handoff/tokens/rwa-search-route.ts -> app/api/rwa-search/route.ts
- handoff/tokens/LiveStockStats.tsx, RwaRegistryTable.tsx, RwaSearch.tsx -> app/components/
- handoff/tokens/verify-mints.mjs, peg-probe.mjs -> scripts/
Then wire into app/rwas/page.tsx: <RwaSearch /> and <RwaRegistryTable /> above the stock cards,
and <LiveStockStats mint={s.mint} /> inside each stock card under the mint box.
Check the import paths and the tokenizedStocks export in app/data/rwas.ts.
After E adds the key, run: node --env-file=.env.local scripts/verify-mints.mjs. Report every CHECK line.
The registry group name "RWA" is case sensitive. Confirm it against docs.tokens.xyz/registry/taxonomy.
Not tested against the live API yet. Fix field names if the real response differs.

### 3. Chat bot grounding
- handoff/chatbot/feed.ts -> app/lib/feed.ts and handoff/chatbot/chat-route.ts -> app/api/chat/route.ts.
- These add a live RWA registry section and a prompt rule. Diff first, merge the changes only.
- The bot also uses GeckoTerminal top volume. Keep that.

### 4. Articles (check which already exist before copying)
- handoff/articles/*-page.tsx -> app/news/<slug>/page.tsx (alpenglow, google-mpc)
- covers -> public/
- Add entries from handoff/articles/ownArticles-entries.md.
- HOLD scout-finance. Do not publish until E confirms: a disclosure line (E knows the founder),
  app screenshots, and the date.

### 5. Featured research
- handoff/components/FeaturedResearch.tsx shows the 8 newest ownArticles, 4 per row. Check whether
  the repo already matches. Replace only if it differs.

### 6. Later
- Stablecoin peg health: E runs scripts/peg-probe.mjs and pastes the raw output to the chat. Do not guess fields.
- GA4 custom events: swap_click, featured_click, outbound_trade, copy_mint, chat_open. Never send wallet addresses.
