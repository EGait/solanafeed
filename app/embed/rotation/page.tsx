// Embeddable rotation chart for other sites:
//   <iframe src="https://www.solanafeed.com/embed/rotation?chart=share&theme=dark" ...>
// chart: share (stacked share chart, default) or map (trend vs momentum quadrant)
// theme: dark (default) or light
// Framing is allowed only for /embed/* (see next.config.ts). No navbar, no chat.

import type { Metadata } from 'next'
import RotationChart from '../../components/RotationChart'
import QuadrantMap from '../../components/QuadrantMap'
import { getRotation, headline, sectors } from '../../lib/rotation'
import { CoinGeckoCredit } from '../../components/Attribution'

export const metadata: Metadata = {
  title: 'Solana Sector Rotation | SolanaFeed',
  robots: { index: false },
}

type Search = Promise<{ chart?: string }>

export default async function EmbedRotation({ searchParams }: { searchParams: Search }) {
  // ?theme=light is applied by the theme script in app/layout.tsx, before paint.
  const { chart } = await searchParams
  const kind = chart === 'map' ? 'map' : 'share'
  const res = await getRotation()
  const refs = sectors.map((s) => ({ id: s.id, name: s.name }))

  return (
    <main className="bg-[var(--bg)] min-h-screen text-gray-100 p-4">
      <div className="flex items-baseline justify-between gap-3 flex-wrap mb-1">
        <a
          href="https://www.solanafeed.com/rotation"
          target="_blank"
          rel="noopener"
          className="text-xs font-medium uppercase tracking-widest"
          style={{ color: 'var(--gold)' }}
        >
          Solana Sector Rotation
        </a>
        <span className="text-[11px] text-gray-500">{kind === 'map' ? 'Trend vs momentum' : 'Share of market cap, 13 weeks'}</span>
      </div>

      {'error' in res ? (
        <p className="text-sm text-gray-500 py-10 text-center">Data is not available right now.</p>
      ) : (
        <>
          <p className="text-sm font-medium mb-3">{headline(res)}</p>
          {kind === 'map' ? <QuadrantMap days={res.quadrant} sectors={refs} /> : <RotationChart weeks={res.weeks} sectors={refs} />}
        </>
      )}

      <p className="text-[11px] text-gray-500 mt-3">
        <a href="https://www.solanafeed.com/rotation" target="_blank" rel="noopener" style={{ color: 'var(--gold)' }}>
          SolanaFeed
        </a>{' '}
        · <CoinGeckoCredit />
      </p>
    </main>
  )
}
