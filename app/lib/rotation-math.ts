// Weekly sector share math for the /rotation page. Pure functions, no fetching,
// so the page and scripts/rotation-check.mts run the exact same code.
//
// 1. Daily sector mcap = sum of its coins' mcap that day x the coin's Solana share.
//    A coin with no data for a day counts as 0.
// 2. Weekly value = average of the 7 days.
// 3. Share = sector mcap / total of all sectors that week.
// 4. Rotation = change in share points vs 1 week and 4 weeks ago.

export type SectorCoin = { id: string; symbol: string; name: string; mint: string | null; solanaShare: number }
export type Sector = { id: string; name: string; categories: string[]; coins: SectorCoin[] }

// CoinGecko /coins/{id}/market_chart market_caps: [unix ms, usd][]
export type McapSeries = [number, number][]

export type Week = {
  end: string // last day of the week, YYYY-MM-DD (UTC)
  total: number
  mcap: Record<string, number>
  share: Record<string, number> // 0..1
}

export type SectorRow = {
  id: string
  name: string
  mcapNow: number
  shareNow: number // 0..1
  change1w: number // share points, e.g. 3.1 means +3.1 points
  change4w: number
}

export type Rotation = { weeks: Week[]; rows: SectorRow[]; missing: string[] }

const DAY = 86_400_000
const dayOf = (ms: number) => Math.floor(ms / DAY)
const isoDay = (day: number) => new Date(day * DAY).toISOString().slice(0, 10)

export function computeRotation(
  sectors: Sector[],
  charts: Record<string, McapSeries | undefined>,
  weeks = 13,
): Rotation {
  // Last value per UTC day for each coin. CoinGecko's final point is often
  // "now" (a partial day), so the newest full day is the one before it.
  const byCoin = new Map<string, Map<number, number>>()
  let newest = 0
  const missing: string[] = []
  for (const s of sectors) {
    for (const c of s.coins) {
      const series = charts[c.id]
      if (!series?.length) {
        missing.push(c.id)
        continue
      }
      const days = new Map<number, number>()
      for (const [ms, v] of series) if (v > 0) days.set(dayOf(ms), v)
      byCoin.set(c.id, days)
      newest = Math.max(newest, ...days.keys())
    }
  }

  const lastDay = newest - 1 // skip today's partial day
  const firstDay = lastDay - weeks * 7 + 1

  const out: Week[] = []
  for (let w = 0; w < weeks; w++) {
    const start = firstDay + w * 7
    const mcap: Record<string, number> = {}
    for (const s of sectors) {
      let sum = 0
      for (let d = start; d < start + 7; d++) {
        for (const c of s.coins) sum += (byCoin.get(c.id)?.get(d) ?? 0) * c.solanaShare
      }
      mcap[s.id] = sum / 7
    }
    const total = Object.values(mcap).reduce((a, b) => a + b, 0)
    const share: Record<string, number> = {}
    for (const s of sectors) share[s.id] = total > 0 ? mcap[s.id] / total : 0
    out.push({ end: isoDay(start + 6), total, mcap, share })
  }

  const now = out[out.length - 1]
  const pts = (a: number, b: number) => Number(((a - b) * 100).toFixed(2))
  const rows = sectors.map((s) => ({
    id: s.id,
    name: s.name,
    mcapNow: now.mcap[s.id],
    shareNow: now.share[s.id],
    change1w: pts(now.share[s.id], out[out.length - 2]?.share[s.id] ?? now.share[s.id]),
    change4w: pts(now.share[s.id], out[out.length - 5]?.share[s.id] ?? now.share[s.id]),
  }))

  return { weeks: out, rows, missing }
}
