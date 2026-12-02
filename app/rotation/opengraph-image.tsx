// Share image for /rotation (X, Telegram, Discord previews). 1200x630, drawn
// from the live data. Image rendering has no CSS variables, so the colors are
// written out here. They copy the dark theme values in app/globals.css
// (--bg, --gold, --up, --down, --series-1..7). Keep them in sync.

import { ImageResponse } from 'next/og'
import { getRotation, headline, sectors } from '../lib/rotation'

export const revalidate = 21600
export const alt = 'Solana Sector Rotation: weekly share of market cap by sector, from SolanaFeed'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const BG = '#0a0a0f'
const GOLD = '#C9A84C'
const UP = '#22C55E'
const DOWN = '#f87171'
const MUTED = '#8a8a95'
const SERIES = ['#338ced', '#e76624', '#00a888', '#d28e05', '#e24d8b', '#0aac23', '#9887ef']

const fmtDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })

export default async function Image() {
  const r = await getRotation()

  if ('error' in r) {
    return new ImageResponse(
      (
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: BG, color: '#f1f1f1' }}>
          <div style={{ fontSize: 28, color: GOLD, letterSpacing: 4 }}>SOLANAFEED</div>
          <div style={{ fontSize: 72, fontWeight: 700, marginTop: 20 }}>Solana Sector Rotation</div>
          <div style={{ fontSize: 30, color: MUTED, marginTop: 20 }}>Where money is moving on Solana, week by week.</div>
        </div>
      ),
      size,
    )
  }

  // Mini 100% stacked area chart.
  const W = 640
  const H = 300
  const n = r.weeks.length
  const x = (i: number) => (i / (n - 1)) * W
  const y = (v: number) => (1 - v) * H
  const paths = sectors.map((s, si) => {
    const lo = r.weeks.map((w) => sectors.slice(0, si).reduce((a, p) => a + w.share[p.id], 0))
    const hi = r.weeks.map((w, i) => lo[i] + w.share[s.id])
    const top = hi.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('')
    const bottom = lo
      .map((_, k) => n - 1 - k)
      .map((i) => `L${x(i).toFixed(1)},${y(lo[i]).toFixed(1)}`)
      .join('')
    return top + bottom + 'Z'
  })

  const rows = [...r.rows].sort((a, b) => b.shareNow - a.shareNow)
  const last = r.weeks[n - 1]

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', padding: '48px 60px', background: BG, color: '#f1f1f1' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', fontSize: 24, color: GOLD, letterSpacing: 4 }}>SOLANAFEED · SECTOR ROTATION</div>
          <div style={{ display: 'flex', fontSize: 22, color: MUTED }}>Week ending {fmtDate(last.end)}</div>
        </div>

        <div style={{ display: 'flex', fontSize: 40, fontWeight: 700, marginTop: 18, lineHeight: 1.2 }}>{headline(r)}</div>

        <div style={{ display: 'flex', marginTop: 28, gap: 44 }}>
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
            {paths.map((d, i) => (
              <path key={i} d={d} fill={SERIES[i]} stroke={BG} strokeWidth={2} />
            ))}
          </svg>

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, height: H }}>
            {rows.map((row) => {
              const i = sectors.findIndex((s) => s.id === row.id)
              const c = row.change1w
              return (
                <div key={row.id} style={{ display: 'flex', alignItems: 'center', fontSize: 24 }}>
                  <div style={{ width: 16, height: 16, borderRadius: 3, background: SERIES[i], marginRight: 12 }} />
                  <div style={{ display: 'flex', flex: 1 }}>{row.name.replace(' and tokenized stocks', '').replace(' and agents', '')}</div>
                  <div style={{ display: 'flex', width: 90, justifyContent: 'flex-end' }}>{(row.shareNow * 100).toFixed(1)}%</div>
                  <div style={{ display: 'flex', width: 90, justifyContent: 'flex-end', color: Math.abs(c) < 0.05 ? MUTED : c > 0 ? UP : DOWN }}>
                    {Math.abs(c) < 0.05 ? '0.0' : `${c > 0 ? '▲' : '▼'} ${Math.abs(c).toFixed(1)}`}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', fontSize: 20, color: MUTED }}>
          <div style={{ display: 'flex', color: GOLD }}>solanafeed.com/rotation</div>
          <div style={{ display: 'flex' }}>Share of market cap, 13 weeks · 1w change in points · Powered by CoinGecko API</div>
        </div>
      </div>
    ),
    size,
  )
}
