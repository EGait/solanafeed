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

// Last value per UTC day for each coin. CoinGecko's final point is often
// "now" (a partial day), so callers use newest - 1 as the last full day.
function parseCharts(sectors: Sector[], charts: Record<string, McapSeries | undefined>) {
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
  return { byCoin, newest, missing }
}

export function computeRotation(
  sectors: Sector[],
  charts: Record<string, McapSeries | undefined>,
  weeks = 13,
): Rotation {
  const { byCoin, newest, missing } = parseCharts(sectors, charts)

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

// ---------------------------------------------------------------------------
// Momentum quadrant ("Rotation Map"). One point per sector per day:
//   x (trend)    = % change in the sector's share of the 7-sector total over
//                  TREND_DAYS. Positive = gaining on the market.
//   y (momentum) = change in x over MOMENTUM_DAYS. Positive = speeding up.
// Daily sector mcap is smoothed with a 7-day average first, so one noisy day
// does not throw a dot around. Quadrants: Leading (+,+), Weakening (+,-),
// Lagging (-,-), Improving (-,+). Sectors tend to move through them clockwise.

export type QuadrantName = 'Leading' | 'Weakening' | 'Lagging' | 'Improving'
export type QuadrantDay = { date: string; points: Record<string, { x: number; y: number }> }

export const TREND_DAYS = 28
export const MOMENTUM_DAYS = 7
const SMOOTH_DAYS = 7

export function quadrantOf(p: { x: number; y: number }): QuadrantName {
  if (p.x >= 0) return p.y >= 0 ? 'Leading' : 'Weakening'
  return p.y >= 0 ? 'Improving' : 'Lagging'
}

export function computeQuadrant(sectors: Sector[], charts: Record<string, McapSeries | undefined>): QuadrantDay[] {
  const { byCoin, newest } = parseCharts(sectors, charts)
  const lastDay = newest - 1
  let firstDay = Infinity
  for (const days of byCoin.values()) for (const d of days.keys()) firstDay = Math.min(firstDay, d)
  if (!Number.isFinite(firstDay) || lastDay <= firstDay) return []

  // Raw daily mcap per sector, then 7-day trailing average, then share.
  const n = lastDay - firstDay + 1
  const raw: Record<string, number[]> = {}
  for (const s of sectors) {
    raw[s.id] = Array.from({ length: n }, (_, i) =>
      s.coins.reduce((sum, c) => sum + (byCoin.get(c.id)?.get(firstDay + i) ?? 0) * c.solanaShare, 0),
    )
  }
  const smooth: Record<string, number[]> = {}
  for (const s of sectors) {
    smooth[s.id] = raw[s.id].map((_, i) => {
      if (i < SMOOTH_DAYS - 1) return NaN
      let sum = 0
      for (let k = i - SMOOTH_DAYS + 1; k <= i; k++) sum += raw[s.id][k]
      return sum / SMOOTH_DAYS
    })
  }
  const share: Record<string, number[]> = {}
  for (const s of sectors) {
    share[s.id] = smooth[s.id].map((v, i) => {
      const total = sectors.reduce((a, t) => a + smooth[t.id][i], 0)
      return total > 0 ? v / total : NaN
    })
  }

  const trend = (id: string, i: number) => {
    const now = share[id][i]
    const then = share[id][i - TREND_DAYS]
    return then > 0 && Number.isFinite(now) ? (now / then - 1) * 100 : NaN
  }

  const out: QuadrantDay[] = []
  for (let i = SMOOTH_DAYS - 1 + TREND_DAYS + MOMENTUM_DAYS; i < n; i++) {
    const points: QuadrantDay['points'] = {}
    for (const s of sectors) {
      const x = trend(s.id, i)
      const y = x - trend(s.id, i - MOMENTUM_DAYS)
      if (Number.isFinite(x) && Number.isFinite(y)) points[s.id] = { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) }
    }
    out.push({ date: isoDay(firstDay + i), points })
  }
  return out
}
