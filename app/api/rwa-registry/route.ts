// app/api/rwa-registry/route.ts
// Reads the Solana Foundation asset registry (GET /v2/registry), keeps the RWA group,
// and returns a total, a breakdown by category, and the top assets by value.
// Values come from Allium, with RWA.xyz as the fallback. Credit both when you show them.
import { NextResponse } from 'next/server'
import { tokensGet } from '../../lib/tokens'

export const runtime = 'nodejs'

type RegistryItem = {
  mint: string
  symbol: string
  name: string | null
  logoURI: string | null
  group: string | null
  category: string | null
  assetClass: string | null
  alliumValueUsd: number | null
  rwaValueUsd: number | null
  marketCapUsd: number | null
}

const valueOf = (i: RegistryItem) => i.alliumValueUsd ?? i.rwaValueUsd ?? 0

export async function GET() {
  try {
    const data = await tokensGet<{ items: RegistryItem[]; syncedAt: number | null }>(
      '/registry?group=RWA&limit=5000',
      600,
      'v2'
    )
    const items = data.items ?? []

    const byCat = new Map<string, { valueUsd: number; count: number }>()
    for (const i of items) {
      const key = i.category ?? 'Other'
      const cur = byCat.get(key) ?? { valueUsd: 0, count: 0 }
      cur.valueUsd += valueOf(i)
      cur.count += 1
      byCat.set(key, cur)
    }

    const byCategory = [...byCat.entries()]
      .map(([category, v]) => ({ category, ...v }))
      .sort((a, b) => b.valueUsd - a.valueUsd)

    const top = [...items]
      .sort((a, b) => valueOf(b) - valueOf(a))
      .slice(0, 10)
      .map((i) => ({
        mint: i.mint,
        symbol: i.symbol,
        name: i.name,
        category: i.category,
        assetClass: i.assetClass,
        valueUsd: valueOf(i) || null,
        marketCapUsd: i.marketCapUsd,
      }))

    return NextResponse.json({
      totalValueUsd: items.reduce((sum, i) => sum + valueOf(i), 0),
      count: items.length,
      byCategory,
      top,
      syncedAt: data.syncedAt ?? null,
    })
  } catch (error) {
    console.error('rwa-registry error:', error)
    return NextResponse.json({ totalValueUsd: 0, count: 0, byCategory: [], top: [], syncedAt: null })
  }
}
