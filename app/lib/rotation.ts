// Server only. Loads 92 days of daily market cap for every sector coin from the
// CoinGecko API and runs the weekly share math. Each coin's chart is cached for
// 24h by Next, so page views never hit CoinGecko directly.
// Key: COINGECKO_API_KEY (Analyst plan, pro-api host). Never NEXT_PUBLIC.

import sectorsData from '../data/rotation-sectors.json'
import { computeQuadrant, computeRotation, type McapSeries, type QuadrantDay, type Rotation, type Sector } from './rotation-math'

export const sectors = sectorsData.sectors as Sector[]

const BASE = 'https://pro-api.coingecko.com/api/v3'
const BATCH = 8

const failures: string[] = []

async function chart(id: string, key: string): Promise<McapSeries | undefined> {
  try {
    const res = await fetch(`${BASE}/coins/${id}/market_chart?vs_currency=usd&days=92&interval=daily`, {
      headers: { 'x-cg-pro-api-key': key },
      next: { revalidate: 86_400 },
    })
    if (!res.ok) {
      failures.push(`HTTP ${res.status}`)
      return undefined
    }
    return ((await res.json()) as { market_caps: McapSeries }).market_caps
  } catch (e) {
    failures.push(e instanceof Error ? e.name : 'fetch error')
    return undefined
  }
}

export type RotationResult = Rotation & { quadrant: QuadrantDay[]; updatedAt: string }
export type RotationError = { error: string }

export async function getRotation(): Promise<RotationResult | RotationError> {
  const key = process.env.COINGECKO_API_KEY
  if (!key) {
    console.error('[rotation] COINGECKO_API_KEY is not set in this environment')
    return { error: 'API key not set on the server' }
  }

  failures.length = 0
  const ids = sectors.flatMap((s) => s.coins.map((c) => c.id))
  const charts: Record<string, McapSeries | undefined> = {}
  // Small batches keep us well under the rate limit on a cold cache.
  for (let i = 0; i < ids.length; i += BATCH) {
    const batch = ids.slice(i, i + BATCH)
    const results = await Promise.all(batch.map((id) => chart(id, key)))
    batch.forEach((id, j) => (charts[id] = results[j]))
  }

  // If most charts failed, show the error state rather than skewed shares.
  const loaded = Object.values(charts).filter(Boolean).length
  if (loaded < ids.length * 0.9) {
    const counts = [...new Set(failures)].map((f) => `${f} x${failures.filter((x) => x === f).length}`).join(', ')
    console.error(`[rotation] only ${loaded}/${ids.length} charts loaded: ${counts}`)
    return { error: `only ${loaded} of ${ids.length} coin histories loaded (${counts})` }
  }

  return {
    ...computeRotation(sectors, charts),
    quadrant: computeQuadrant(sectors, charts),
    updatedAt: new Date().toISOString(),
  }
}

// "RWA gained 1.2 points of share this week. Liquid staking gave up 0.5."
export function headline(r: Rotation): string {
  const sorted = [...r.rows].sort((a, b) => b.change1w - a.change1w)
  const up = sorted[0]
  const down = sorted[sorted.length - 1]
  const pts = (n: number) => `${Math.abs(n).toFixed(1)} ${Math.abs(n) === 1 ? 'point' : 'points'}`
  if (up.change1w < 0.05 && down.change1w > -0.05) return 'Sector shares held steady this week.'
  const parts = []
  if (up.change1w >= 0.05) parts.push(`${up.name} gained ${pts(up.change1w)} of share this week.`)
  if (down.change1w <= -0.05) parts.push(`${down.name} gave up ${pts(down.change1w)}.`)
  return parts.join(' ')
}
