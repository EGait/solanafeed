// app/api/rwa-volume/route.ts
// RWAs on Solana by volume. Merges the Tokens.xyz curated lists for stocks, ETFs,
// metals and treasuries (GET /v1/assets/curated). The table filters and sorts client side.
// Curated rows group every token version of an asset, so volume is the asset total.
// Volume windows available: 24h and 30d. Price change windows: 1h and 24h.
// v2 has no market data, so this stays on v1.
import { NextResponse } from 'next/server'
import { tokensGet } from '../../lib/tokens'

export const runtime = 'nodejs'

// Curated list ids. Each list comes back sorted by 24h volume.
const LISTS = ['stocks', 'etfs', 'metals', 'rwas'] as const

// Shape from docs.tokens.xyz/v1/endpoints/lists-and-trending (only the fields we use).
type CuratedAsset = {
  assetId: string
  name: string | null
  symbol: string | null
  stats: {
    price: number | null
    volume24hUSD: number | null
    volume30dUSD: number | null
    marketCap: number | null
    priceChange1hPercent: number | null
    priceChange24hPercent: number | null
  } | null
}

export async function GET() {
  try {
    const results = await Promise.allSettled(
      LISTS.map((list) =>
        tokensGet<{ assets?: CuratedAsset[] }>(
          `/assets/curated?list=${list}&groupBy=asset&limit=100`,
          300
        ).then((data) => ({ list, assets: data?.assets ?? [] }))
      )
    )

    // One failed list should not blank the whole table.
    const byId = new Map<string, CuratedAsset & { list: string }>()
    for (const r of results) {
      if (r.status !== 'fulfilled') continue
      for (const a of r.value.assets) {
        const traded = (a?.stats?.volume24hUSD ?? 0) > 0 || (a?.stats?.volume30dUSD ?? 0) > 0
        if (traded && !byId.has(a.assetId)) byId.set(a.assetId, { ...a, list: r.value.list })
      }
    }
    if (byId.size === 0) throw new Error('No RWA volume data returned')

    const assets = [...byId.values()].map((a) => ({
      assetId: a.assetId,
      name: a.name,
      symbol: a.symbol,
      list: a.list,
      price: a.stats?.price ?? null,
      volume24h: a.stats?.volume24hUSD ?? null,
      volume30d: a.stats?.volume30dUSD ?? null,
      marketCap: a.stats?.marketCap ?? null,
      change1h: a.stats?.priceChange1hPercent ?? null,
      change24h: a.stats?.priceChange24hPercent ?? null,
    }))

    return NextResponse.json({ assets, updatedAt: new Date().toISOString() })
  } catch (error) {
    console.error('rwa-volume error:', error)
    return NextResponse.json(
      { assets: [], error: 'Failed to fetch RWA volume', updatedAt: new Date().toISOString() },
      { status: 200 } // frontend shows an empty state instead
    )
  }
}
