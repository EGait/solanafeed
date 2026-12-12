// Home page block for the Sector Rotation map: headline, chart, link to the full page.
// Shares the same 24h data cache as /rotation. Hidden if the data fails to load.

import RotationChart from './RotationChart'
import QuadrantMap from './QuadrantMap'
import { CoinGeckoCredit } from './Attribution'
import TrackedLink from './TrackedLink'
import { getRotation, headline, sectors } from '../lib/rotation'

export default async function RotationHome() {
  const res = await getRotation()
  if ('error' in res) return null
  const refs = sectors.map((s) => ({ id: s.id, name: s.name }))
  const card = { border: '1px solid rgba(var(--gold-rgb),0.2)', backgroundColor: 'rgba(var(--gold-rgb),0.04)' }

  return (
    <section className="px-6 py-12 border-b" style={{ borderColor: 'rgba(var(--gold-rgb),0.2)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between gap-3 flex-wrap mb-1">
          <div className="flex items-center gap-3">
            <h2 className="text-xs font-medium uppercase tracking-widest" style={{ color: 'var(--gold)' }}>
              Solana Sector Rotation
            </h2>
            <span
              className="text-[10px] px-2 py-0.5 rounded-full border"
              style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)', borderColor: 'rgba(var(--gold-rgb),0.3)', color: 'var(--gold)' }}
            >
              Weekly
            </span>
          </div>
          <div className="flex items-center gap-4">
            <TrackedLink
              event="rotation_click"
              params={{ placement: 'home_wallet' }}
              href="/rotation#wallet"
              className="text-sm px-3 py-1.5 rounded-lg font-medium hover:opacity-90 transition-opacity"
              style={{ backgroundColor: 'var(--gold)', color: 'var(--bg)' }}
            >
              Compare your wallet
            </TrackedLink>
            <TrackedLink event="rotation_click" params={{ placement: 'home_full_map' }} href="/rotation" className="text-sm hover:opacity-80 transition-opacity" style={{ color: 'var(--gold)' }}>
              Full map →
            </TrackedLink>
          </div>
        </div>
        <p className="text-lg md:text-xl font-medium mt-3 mb-5">{headline(res)}</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl p-4 md:p-6 min-w-0" style={card}>
            <h3 className="text-sm text-gray-400 mb-3">Share of market cap, last 13 weeks</h3>
            <RotationChart weeks={res.weeks} sectors={refs} />
          </div>
          {res.quadrant.length > 0 && (
            <div className="rounded-xl p-4 md:p-6 min-w-0" style={card}>
              <h3 className="text-sm text-gray-400 mb-1">Rotation map</h3>
              <p className="text-xs text-gray-500 mb-3">Right: gaining share over 4 weeks. Up: speeding up this week.</p>
              <QuadrantMap days={res.quadrant} sectors={refs} />
            </div>
          )}
        </div>
        <p className="text-xs text-gray-600 mt-3">
          7 Solana sectors. <CoinGeckoCredit />.
        </p>
      </div>
    </section>
  )
}
