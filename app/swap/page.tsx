'use client'

import { useEffect, useRef } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function SwapPage() {
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current || !window.Jupiter) return
    initialized.current = true

    window.Jupiter.init({
      displayMode: 'integrated',
      integratedTargetId: 'jupiter-terminal',
      formProps: {
        referralAccount: '8gVQuCpkrmFTZH3ymTRUKV4meWX8gCpvZ5MmpvEzhpqj',
        referralFee: 50,
      },
    })
  }, [])

  return (
    <main className="bg-[var(--bg)] min-h-screen text-gray-100">
      <Navbar />

      <div className="px-6 md:px-8 py-12 border-b text-center" style={{ borderColor: 'rgba(var(--gold-rgb),0.2)' }}>
        <div className="inline-block text-xs px-3 py-1 rounded-full mb-4 border" style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)', borderColor: 'rgba(var(--gold-rgb),0.3)', color: 'var(--gold)' }}>
          Token Swap
        </div>
        <h1 className="text-3xl md:text-4xl font-medium mb-3">
          Swap{' '}
          <span style={{ color: 'var(--gold)' }}>Solana Tokens</span>
        </h1>
        <p className="text-gray-500 text-sm max-w-md mx-auto">
          Swap any Solana token at the best rates powered by Jupiter routing across all major Solana DEXs.
        </p>
      </div>

      <div className="flex justify-center items-start py-8 px-4">
        <div
          id="jupiter-terminal"
          style={{
            width: '100%',
            maxWidth: '480px',
            minHeight: '700px',
            height: '700px',
            borderRadius: '16px',
            overflow: 'visible',
          }}
        />
      </div>

      <Footer />
    </main>
  )
}