'use client'

import { useRouter } from 'next/navigation'
import HeroChat from './HeroChat'

export default function Hero() {
  const router = useRouter()

  return (
    <div className="text-center px-6 py-10 md:py-16 border-b" style={{ borderColor: 'rgba(var(--gold-rgb),0.2)' }}>
      <img
        src="/icon.png"
        alt="SolanaFeed"
        className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-3 object-contain"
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
        Top projects , breaking news, and token swaps — all in one place for the Solana ecosystem.
      </p>
      <div className="flex flex-wrap gap-2 justify-center">
        <button
          onClick={() => router.push('/projects')}
          className="text-sm md:text-base px-4 py-2 md:px-6 md:py-2.5 rounded-lg font-medium hover:opacity-90 transition-opacity"
          style={{ backgroundColor: 'var(--gold)', color: 'var(--bg)' }}
        >
          Projects
        </button>
        <button
          onClick={() => router.push('/discovery')}
          className="text-sm md:text-base px-4 py-2 md:px-6 md:py-2.5 rounded-lg hover:opacity-80 transition-opacity border flex items-center gap-2"
          style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}
        >
          Startup Discovery
          <span className="text-[10px] px-1.5 py-0.5 rounded font-medium" style={{ backgroundColor: 'var(--gold)', color: 'var(--bg)' }}>
            NEW
          </span>
        </button>
        <button
          onClick={() => router.push('/news')}
          className="text-sm md:text-base px-4 py-2 md:px-6 md:py-2.5 rounded-lg hover:opacity-80 transition-opacity border"
          style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}
        >
          News
        </button>
        <button
          onClick={() => router.push('/lsts')}
          className="text-sm md:text-base px-4 py-2 md:px-6 md:py-2.5 rounded-lg hover:opacity-80 transition-opacity border"
          style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}
        >
          LSTs
        </button>
        <button
          onClick={() => router.push('/stablecoins')}
          className="text-sm md:text-base px-4 py-2 md:px-6 md:py-2.5 rounded-lg hover:opacity-80 transition-opacity border"
          style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}
        >
          Stablecoins
        </button>
        <button
          onClick={() => router.push('/rwas')}
          className="text-sm md:text-base px-4 py-2 md:px-6 md:py-2.5 rounded-lg hover:opacity-80 transition-opacity border"
          style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}
        >
          RWAs
        </button>
        <button
          onClick={() => router.push('/swap')}
          className="text-sm md:text-base px-4 py-2 md:px-6 md:py-2.5 rounded-lg hover:opacity-80 transition-opacity border"
          style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}
        >
          Swap
        </button>
        <button
          onClick={() => router.push('/learn')}
          className="text-sm md:text-base px-4 py-2 md:px-6 md:py-2.5 rounded-lg hover:opacity-80 transition-opacity border"
          style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}
        >
          Learn
        </button>
      </div>

      {/* Ask bar — compact mode, sits right under the buttons */}
      <div className="mt-8">
        <HeroChat compact />
      </div>
    </div>
  )
}