'use client'

import { useRouter } from 'next/navigation'
import HeroChat from './HeroChat'
import { track } from '../lib/analytics'

export default function Hero() {
  const router = useRouter()

  return (
    <div className="text-center px-6 py-10 md:py-16 border-b" style={{ borderColor: 'rgba(var(--gold-rgb),0.2)' }}>
      <img
        src="/icon.png"
        alt="SolanaFeed"
        className="logo-dark w-14 h-14 md:w-16 md:h-16 mx-auto mb-3 object-contain"
      />
      <img
        src="/icon-light.png"
        alt="SolanaFeed"
        className="logo-light w-14 h-14 md:w-16 md:h-16 mx-auto mb-3 object-contain"
      />
      <div className="inline-block text-xs md:text-sm px-3 py-1 rounded-full mb-4 border" style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)', borderColor: 'rgba(var(--gold-rgb),0.3)', color: 'var(--gold)' }}>
        Your Solana universe,  all in one place
      </div>
      <h1 className="text-4xl md:text-6xl font-medium leading-tight mb-3">
        The hub for everything{" "}
        <span style={{ color: 'var(--gold)' }}>
          Solana
        </span>
      </h1>
      <p className="text-gray-500 text-sm md:text-base max-w-md md:max-w-xl mx-auto mb-5 leading-relaxed">
        Live Solana data, research and news. Swap with Jupiter.
      </p>
      <div className="flex flex-wrap gap-2 justify-center">
        <button
          onClick={() => { track('rotation_click', { placement: 'hero' }); router.push('/rotation') }}
          className="text-sm md:text-base px-4 py-2 md:px-6 md:py-2.5 rounded-lg font-medium hover:opacity-90 transition-opacity border"
          style={{ backgroundColor: 'var(--gold)', borderColor: 'var(--gold)', color: 'var(--bg)' }}
        >
          Sector Rotation
        </button>
        <button
          onClick={() => { track('discovery_click', { placement: 'hero' }); router.push('/discovery') }}
          className="text-sm md:text-base px-4 py-2 md:px-6 md:py-2.5 rounded-lg hover:opacity-80 transition-opacity border"
          style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}
        >
          Startup Discovery
        </button>
        <button
          onClick={() => { track('swap_click', { token: 'none', placement: 'hero' }); router.push('/swap') }}
          className="text-sm md:text-base px-4 py-2 md:px-6 md:py-2.5 rounded-lg hover:opacity-80 transition-opacity border"
          style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}
        >
          Swap
        </button>
      </div>

      {/* Asset pages: smaller second row so the main buttons stay the focus */}
      <div className="flex flex-wrap gap-2 justify-center mt-3">
        {[
          { href: '/rwas', label: 'RWAs' },
          { href: '/lsts', label: 'LSTs' },
          { href: '/stablecoins', label: 'Stablecoins' },
        ].map((b) => (
          <button
            key={b.href}
            onClick={() => { track('hero_asset_click', { page: b.label }); router.push(b.href) }}
            className="text-xs md:text-sm px-3 py-1.5 md:px-4 rounded-full hover:opacity-80 transition-opacity border"
            style={{ borderColor: 'rgba(var(--gold-rgb),0.4)', backgroundColor: 'rgba(var(--gold-rgb),0.04)', color: 'var(--gold)' }}
          >
            {b.label}
          </button>
        ))}
      </div>

      {/* Ask bar — compact mode, sits right under the buttons */}
      <div className="mt-8">
        <HeroChat compact />
      </div>
    </div>
  )
}