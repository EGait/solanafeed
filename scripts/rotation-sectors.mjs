// Builds the sector member list for the /rotation page.
// Run: node --env-file=.env.local scripts/rotation-sectors.mjs
// Writes app/data/rotation-sectors.json. Never prints the API key.
//
// Method: coins in CoinGecko's solana-ecosystem category that are also in the
// sector's general category. SOL and stablecoins are excluded. A coin in two
// sectors goes to the first one in SECTORS order. Keep the top 15 by market cap.
// Only coins whose home chain is Solana count, with one exception: tokenized
// stocks (xStocks etc) live on many chains, so we count only their Solana part.
// That holds even when CoinGecko lists Solana as their home chain.
// That Solana market cap comes from tokens.xyz (needs TOKENS_API_KEY), and the
// mint must be one tokens.xyz recognizes. solanaShare = Solana mcap / global mcap.

import { writeFileSync } from 'node:fs'

const KEY = process.env.COINGECKO_API_KEY
if (!KEY) {
  console.error('COINGECKO_API_KEY is missing from .env.local')
  process.exit(1)
}
const TOKENS_KEY = process.env.TOKENS_API_KEY
if (!TOKENS_KEY) {
  console.error('TOKENS_API_KEY is missing from .env.local')
  process.exit(1)
}
const BASE = 'https://pro-api.coingecko.com/api/v3'
const TOP_N = 15

// Priority order matters: first match wins.
const SECTORS = [
  { id: 'meme', name: 'Meme', categories: ['solana-meme-coins'] },
  // Before DeFi, so LSTs like mSOL that are also tagged DeFi land here.
  { id: 'liquid-staking', name: 'Liquid staking', categories: ['liquid-staking-tokens'] },
  {
    id: 'defi',
    name: 'DeFi',
    categories: ['decentralized-finance-defi', 'decentralized-exchange', 'lending-borrowing', 'decentralized-perpetuals'],
  },
  { id: 'ai', name: 'AI and agents', categories: ['artificial-intelligence', 'ai-agents'] },
  { id: 'depin', name: 'DePIN', categories: ['depin'] },
  { id: 'rwa', name: 'RWA and tokenized stocks', categories: ['real-world-assets-rwa', 'tokenized-stock'] },
  { id: 'gaming', name: 'Gaming', categories: ['gaming'] },
]
const EXCLUDE_CATEGORIES = ['stablecoins']
const EXCLUDE_IDS = new Set(['solana', 'wrapped-solana'])
// Yield-bearing dollar tokens (PSTUSDC, syrupUSDC...) act like stablecoins.
const isDollarToken = (c) => /usd/i.test(c.symbol)
// Multichain coins allowed in, counted at their Solana share only.
const SOLANA_SHARE_CATEGORY = 'tokenized-stock'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function get(path) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(BASE + path, { headers: { 'x-cg-pro-api-key': KEY, accept: 'application/json' } })
    if (res.status === 429) {
      await sleep(5000 * (attempt + 1))
      continue
    }
    if (!res.ok) throw new Error(`${res.status} on ${path}`)
    return res.json()
  }
  throw new Error(`rate limited on ${path}`)
}

// All coins in a category, sorted by market cap. 250 per page.
async function marketsFor(category) {
  const out = []
  for (let page = 1; page < 40; page++) {
    const rows = await get(`/coins/markets?vs_currency=usd&category=${category}&order=market_cap_desc&per_page=250&page=${page}`)
    out.push(...rows)
    if (rows.length < 250) break
    await sleep(150)
  }
  return out
}

// home: CoinGecko's asset_platform_id, the chain the main contract lives on.
// Null means a chain's own native coin (INJ etc). mint: the Solana address, if any.
const coinCache = new Map()
async function coinInfo(id) {
  if (!coinCache.has(id)) {
    const d = await get(`/coins/${id}?localization=false&tickers=false&market_data=false&community_data=false&developer_data=false&sparkline=false`)
    coinCache.set(id, { home: d.asset_platform_id, mint: d.platforms?.solana || null })
    await sleep(130)
  }
  return coinCache.get(id)
}

// Solana-only market cap per mint from tokens.xyz. Mints it does not know are left out.
async function solanaMcaps(mints) {
  const out = new Map()
  for (let i = 0; i < mints.length; i += 50) {
    const batch = mints.slice(i, i + 50)
    const res = await fetch(`https://api.tokens.xyz/v1/assets/variant-markets?mints=${batch.join(',')}`, {
      headers: { 'x-api-key': TOKENS_KEY },
    })
    if (!res.ok) throw new Error(`tokens.xyz ${res.status}`)
    const { variants = [] } = await res.json()
    for (const v of variants) {
      if (v?.assetId && v.chain === 'solana' && v.market?.marketCap > 0) out.set(v.mint, v.market.marketCap)
    }
  }
  return out
}

const solana = await marketsFor('solana-ecosystem')
const solanaById = new Map(solana.map((c) => [c.id, c]))
console.log(`solana-ecosystem: ${solana.length} coins`)

const excluded = new Set(EXCLUDE_IDS)
for (const cat of EXCLUDE_CATEGORIES) for (const c of await marketsFor(cat)) excluded.add(c.id)

const assigned = new Set()
const result = []
for (const s of SECTORS) {
  const perCategory = {}
  const ids = new Set()
  const shareIds = new Set()
  for (const cat of s.categories) {
    const rows = await marketsFor(cat)
    const onSolana = rows.filter((c) => solanaById.has(c.id))
    perCategory[cat] = onSolana.length
    for (const c of onSolana) {
      ids.add(c.id)
      if (cat === SOLANA_SHARE_CATEGORY) shareIds.add(c.id)
    }
  }
  const candidates = [...ids]
    .map((id) => solanaById.get(id))
    .filter((c) => !excluded.has(c.id) && !isDollarToken(c) && c.market_cap > 0)
  const free = candidates.filter((c) => !assigned.has(c.id)).sort((a, b) => b.market_cap - a.market_cap)

  // Home chain Solana counts in full. Multichain coins like LINK carry their
  // whole global market cap and would swamp the shares, so they are skipped,
  // except tokenized stocks, which count at their Solana share.
  const picked = []
  const skipped = []
  const shareMints = []
  for (const c of free) {
    if (picked.filter((p) => p.solanaShare === 1).length >= TOP_N) break
    const info = await coinInfo(c.id)
    // Tokenized stocks always use their Solana share, even with Solana as home chain.
    if (shareIds.has(c.id) && info.mint) shareMints.push({ c, mint: info.mint })
    else if (info.home === 'solana') picked.push({ c, mint: info.mint, solanaShare: 1 })
    else skipped.push(c.symbol.toUpperCase())
  }
  if (shareMints.length) {
    const solMcap = await solanaMcaps(shareMints.map((x) => x.mint))
    for (const { c, mint } of shareMints) {
      const m = solMcap.get(mint)
      if (m) picked.push({ c, mint, solanaShare: Math.min(1, m / c.market_cap) })
      else skipped.push(`${c.symbol.toUpperCase()} (no tokens.xyz match)`)
    }
  }
  const top = picked
    .map((p) => ({ ...p, solMcap: p.c.market_cap * p.solanaShare }))
    .sort((a, b) => b.solMcap - a.solMcap)
    .slice(0, TOP_N)
  top.forEach((p) => assigned.add(p.c.id))

  const mcap = top.reduce((sum, p) => sum + p.solMcap, 0)
  result.push({
    id: s.id,
    name: s.name,
    categories: s.categories,
    coins: top.map((p) => ({
      id: p.c.id,
      symbol: p.c.symbol.toUpperCase(),
      name: p.c.name,
      mint: p.mint,
      solanaShare: Number(p.solanaShare.toFixed(4)),
    })),
  })
  console.log(
    `\n${s.name}: ${candidates.length} candidates (${Object.entries(perCategory).map(([k, v]) => `${k} ${v}`).join(', ')}), ` +
      `${free.length} after earlier sectors, top ${top.length} mcap $${(mcap / 1e9).toFixed(2)}B`,
  )
  if (skipped.length) console.log(`  skipped (home chain not Solana): ${skipped.join(', ')}`)
  console.log(
    '  ' +
      top
        .map((p) => `${p.c.symbol.toUpperCase()} $${(p.solMcap / 1e6).toFixed(0)}M${p.solanaShare < 1 ? ` (${Math.round(p.solanaShare * 100)}% on Solana)` : ''}`)
        .join(', '),
  )
}

// Safety check before saving. This also runs unattended every week (GitHub Action),
// so a bad API day must never publish a broken list. Stop without writing if
// any sector is too small or the tokenized stocks lost their Solana share.
const MIN_COINS = 10
const problems = []
for (const s of result) if (s.coins.length < MIN_COINS) problems.push(`${s.name} has only ${s.coins.length} coins`)
const rwa = result.find((s) => s.id === 'rwa')
if (!rwa?.coins.some((c) => c.solanaShare < 1)) problems.push('no tokenized stocks with a Solana share (tokens.xyz may be down)')
if (problems.length) {
  console.error(`
Not saving. ${problems.join('; ')}.`)
  process.exit(1)
}

writeFileSync(
  new URL('../app/data/rotation-sectors.json', import.meta.url),
  JSON.stringify({ builtAt: new Date().toISOString(), topN: TOP_N, sectors: result }, null, 2) + '\n',
)
console.log('\nSaved app/data/rotation-sectors.json')
