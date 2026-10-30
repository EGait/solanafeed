// app/api/rwa-live/route.ts
// One batch call to the Tokens registry covers every tokenized stock on the RWA page.
// Docs: GET /v1/assets/variant-markets (max 50 mints, one row per mint, cached 1 minute).
// An unregistered mint comes back with assetId null instead of an error.
import { NextResponse } from 'next/server'
import { tokensGet } from '../../lib/tokens'
import { tokenizedStocks } from '../../data/rwas'

export const runtime = 'nodejs'

type StockLive = {
  mint: string
  status: 'verified' | 'unlisted' | 'unavailable'
  assetId?: string
  name?: string | null
  price?: number | null
  change24h?: number | null
  volume24h?: number | null
  liquidity?: number | null
}

// Shape from docs.tokens.xyz/v1/endpoints/batch-snapshots (only the fields we use).
type VariantRow = {
  mint: string
  assetId: string | null
  market: {
    name?: string | null
    price?: number | null
    priceChange24hPercent?: number | null
    volume24hUSD?: number | null
    liquidity?: number | null
  } | null
}

export async function GET() {
  const mints = tokenizedStocks.map((s) => s.mint)

  try {
    const data = await tokensGet<{ variants?: (VariantRow | null)[] }>(
      `/assets/variant-markets?mints=${mints.join(',')}`,
      120
    )
    // Skip null rows so one bad entry cannot break the whole response.
    const rows = (data?.variants ?? []).filter((r): r is VariantRow => r != null)
    const byMint = new Map(rows.map((r) => [r.mint, r]))

    const stocks: StockLive[] = mints.map((mint) => {
      const row = byMint.get(mint)
      if (!row) return { mint, status: 'unavailable' }
      if (!row.assetId) return { mint, status: 'unlisted' }

      const m = row.market
      return {
        mint,
        status: 'verified',
        assetId: row.assetId,
        name: m?.name ?? null,
        price: m?.price ?? null,
        change24h: m?.priceChange24hPercent ?? null,
        volume24h: m?.volume24hUSD ?? null,
        liquidity: m?.liquidity ?? null,
      }
    })

    return NextResponse.json({ stocks, updatedAt: new Date().toISOString() })
  } catch (error) {
    console.error('rwa-live error:', error)
    const stocks: StockLive[] = mints.map((mint) => ({ mint, status: 'unavailable' }))
    return NextResponse.json({ stocks, updatedAt: new Date().toISOString() })
  }
}
