// Pulls 92 days (13 full weeks) of daily market cap for every sector coin and prints the
// weekly shares, using the same math as the /rotation page.
// Run: node --env-file=.env.local scripts/rotation-check.mts
// Charts are cached in .cache/rotation-charts.json for 24h, so re-runs are free.

import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { computeRotation, type McapSeries, type Sector } from '../app/lib/rotation-math.ts'

const KEY = process.env.COINGECKO_API_KEY
if (!KEY) {
  console.error('COINGECKO_API_KEY is missing from .env.local')
  process.exit(1)
}

const { sectors } = JSON.parse(readFileSync('app/data/rotation-sectors.json', 'utf8')) as { sectors: Sector[] }
const CACHE = '.cache/rotation-charts.json'
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

let charts: Record<string, McapSeries> = {}
if (existsSync(CACHE) && Date.now() - statSync(CACHE).mtimeMs < 86_400_000) {
  charts = JSON.parse(readFileSync(CACHE, 'utf8'))
  console.log(`Using cached charts (${Object.keys(charts).length} coins)`)
}

const ids = sectors.flatMap((s) => s.coins.map((c) => c.id)).filter((id) => !charts[id])
for (const [i, id] of ids.entries()) {
  const url = `https://pro-api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=92&interval=daily`
  const res = await fetch(url, { headers: { 'x-cg-pro-api-key': KEY } })
  if (res.ok) charts[id] = ((await res.json()) as { market_caps: McapSeries }).market_caps
  else console.log(`  ${id}: HTTP ${res.status}`)
  if ((i + 1) % 20 === 0) console.log(`  fetched ${i + 1}/${ids.length}`)
  await sleep(150)
}
if (ids.length) {
  mkdirSync('.cache', { recursive: true })
  writeFileSync(CACHE, JSON.stringify(charts))
}

const r = computeRotation(sectors, charts)
const pct = (x: number) => (x * 100).toFixed(1).padStart(5)
const name = (id: string) => sectors.find((s) => s.id === id)!.name.slice(0, 8).padEnd(8)

console.log('\nWeekly share (%), week ending:')
console.log('         ' + r.weeks.map((w) => w.end.slice(5)).join('  '))
for (const s of sectors) console.log(name(s.id) + ' ' + r.weeks.map((w) => pct(w.share[s.id])).join('  '))
console.log('Total $B ' + r.weeks.map((w) => (w.total / 1e9).toFixed(2).padStart(5)).join('  '))

console.log('\nNow:')
for (const row of r.rows)
  console.log(
    `  ${row.name.padEnd(26)} $${(row.mcapNow / 1e9).toFixed(2)}B  share ${pct(row.shareNow)}%  1w ${row.change1w >= 0 ? '+' : ''}${row.change1w}  4w ${row.change4w >= 0 ? '+' : ''}${row.change4w}`,
  )

// Coins with fewer than ~80 daily points: new listings or gaps.
const thin = Object.entries(charts).filter(([, s]) => s.length < 80).map(([id, s]) => `${id} (${s.length})`)
if (thin.length) console.log(`\nShort history: ${thin.join(', ')}`)
if (r.missing.length) console.log(`Missing: ${r.missing.join(', ')}`)
