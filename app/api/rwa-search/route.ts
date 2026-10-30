// app/api/rwa-search/route.ts
// Search the Solana Foundation registry by symbol, name, or mint.
// Uses GET /v2/registry. The list is kept in memory for 10 minutes so each
// keystroke does not refetch about 3,300 rows.
import { NextRequest, NextResponse } from 'next/server'
import { tokensGet } from '../../lib/tokens'

export const runtime = 'nodejs'

type Item = {
  mint: string
  symbol: string
  name: string | null
  group: string | null
  category: string | null
  assetClass: string | null
  alliumValueUsd: number | null
  rwaValueUsd: number | null
  marketCapUsd: number | null
  hasTokenPage: boolean
  assetId: string | null
  rank: number
}

const TTL_MS = 10 * 60 * 1000
let cache: { at: number; items: Item[] } | null = null

async function loadRegistry(): Promise<Item[]> {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.items
  const data = await tokensGet<{ items: Item[] }>('/registry?limit=5000', 600, 'v2')
  cache = { at: Date.now(), items: data.items ?? [] }
  return cache.items
}

export async function GET(req: NextRequest) {
  const raw = (req.nextUrl.searchParams.get('q') ?? '').trim()
  const q = raw.toLowerCase()
  if (q.length < 2) return NextResponse.json({ results: [] })

  try {
    const items = await loadRegistry()

    const matches = items.filter(
      (i) =>
        i.symbol?.toLowerCase().includes(q) ||
        i.name?.toLowerCase().includes(q) ||
        i.mint === raw
    )

    // Exact symbol first, then the registry's own ordering.
    matches.sort((a, b) => {
      const ax = a.symbol?.toLowerCase() === q ? 0 : 1
      const bx = b.symbol?.toLowerCase() === q ? 0 : 1
      return ax - bx || a.rank - b.rank
    })

    const results = matches.slice(0, 8).map((i) => ({
      mint: i.mint,
      symbol: i.symbol,
      name: i.name,
      group: i.group,
      category: i.category,
      assetClass: i.assetClass,
      valueUsd: i.alliumValueUsd ?? i.rwaValueUsd ?? null,
      marketCapUsd: i.marketCapUsd,
      registered: i.hasTokenPage,
    }))

    return NextResponse.json({ results, total: matches.length })
  } catch (error) {
    console.error('rwa-search error:', error)
    return NextResponse.json({ results: [], error: true })
  }
}
