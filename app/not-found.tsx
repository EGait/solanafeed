'use client'

import { useRouter } from 'next/navigation'

export default function NotFound() {
  const router = useRouter()

  return (
    <main className="bg-[var(--bg)] min-h-screen text-gray-100 flex items-center justify-center">
      <div className="text-center px-6">
        <img
          src="/icon.png"
          alt="SolanaFeed"
          className="logo-dark w-16 h-16 mx-auto mb-6 object-contain opacity-50"
        />
        <img
          src="/icon-light.png"
          alt="SolanaFeed"
          className="logo-light w-16 h-16 mx-auto mb-6 object-contain opacity-50"
        />
        <div className="text-6xl font-medium mb-4" style={{ color: 'var(--gold)' }}>
          404
        </div>
        <div className="text-xl font-medium text-gray-200 mb-3">
          Page not found
        </div>
        <p className="text-gray-500 text-sm max-w-sm mx-auto mb-8">
          This page does not exist or has been moved. Head back to the homepage to explore Solana.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => router.push('/')}
            className="text-sm px-5 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
            style={{ backgroundColor: 'var(--gold)', color: 'var(--bg)' }}
          >
            Go home
          </button>
          <button
            onClick={() => router.push('/news')}
            className="text-sm px-5 py-2 rounded-lg hover:opacity-80 transition-opacity border"
            style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}
          >
            Read news
          </button>
        </div>
      </div>
    </main>
  )
}