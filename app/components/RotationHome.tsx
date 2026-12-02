// Home page block for the Sector Rotation map: headline, chart, link to the full page.
// Shares the same 24h data cache as /rotation. Hidden if the data fails to load.

import RotationChart from './RotationChart'
import { getRotation, headline, sectors } from '../lib/rotation'

export default async function RotationHome() {
  const res = await getRotation()
  if ('error' in res) return null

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
          <a href="/rotation" className="text-sm hover:opacity-80 transition-opacity" style={{ color: 'var(--gold)' }}>
            Full map →
          </a>
        </div>
        <p className="text-lg md:text-xl font-medium mt-3 mb-5">{headline(res)}</p>
        <div className="rounded-xl p-4 md:p-6" style={{ border: '1px solid rgba(var(--gold-rgb),0.2)', backgroundColor: 'rgba(var(--gold-rgb),0.04)' }}>
          <RotationChart weeks={res.weeks} sectors={sectors.map((s) => ({ id: s.id, name: s.name }))} />
        </div>
        <p className="text-xs text-gray-600 mt-3">
          Share of market cap for 7 Solana sectors, last 13 weeks. Data by CoinGecko API.
        </p>
      </div>
    </section>
  )
}
