// Solana Sector Rotation Map (Long Tail hackathon, Dec 2026).
// Placeholder for now. Charts, table and live DEX volume bars come next.
// Not linked from the navbar until it has real data.

import type { Metadata } from 'next'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  title: 'Solana Sector Rotation Map | SolanaFeed',
  description: 'Which Solana sectors are gaining or losing share of market cap, week by week.',
}

export default function RotationPage() {
  return (
    <main className="bg-[var(--bg)] min-h-screen text-gray-100">
      <Navbar />

      <div className="px-6 md:px-8 py-12 border-b text-center" style={{ borderColor: 'rgba(var(--gold-rgb),0.2)' }}>
        <div
          className="inline-block text-xs px-3 py-1 rounded-full mb-4 border"
          style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)', borderColor: 'rgba(var(--gold-rgb),0.3)', color: 'var(--gold)' }}
        >
          Coming soon
        </div>
        <h1 className="text-3xl md:text-4xl font-medium mb-3">
          Sector <span style={{ color: 'var(--gold)' }}>Rotation</span>
        </h1>
        <p className="text-gray-500 text-sm max-w-md mx-auto">
          Seven Solana sectors and their share of market cap, week by week. Plus live DEX volume by sector.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-6 md:px-8 py-12">
        <div className="rounded-xl p-6 text-center text-sm text-gray-500" style={{ border: '1px solid rgba(var(--gold-rgb),0.2)', backgroundColor: 'rgba(var(--gold-rgb),0.04)' }}>
          Charts are on the way.
        </div>

        <p className="text-xs text-gray-600 mt-8 text-center">
          Data by{' '}
          <a href="https://www.coingecko.com/en/api" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--gold)' }}>
            CoinGecko API
          </a>
        </p>
      </div>

      <Footer />
    </main>
  )
}
