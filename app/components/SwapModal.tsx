'use client'

import { useEffect } from 'react'
import { track } from '../lib/analytics'

type Props = {
  isOpen: boolean
  onClose: () => void
  defaultToMint?: string
  defaultToSymbol?: string
}

export default function SwapModal({ isOpen, onClose, defaultToMint, defaultToSymbol }: Props) {
  useEffect(() => {
    if (!isOpen) return
    track('swap_click', { token: defaultToSymbol ?? 'default', page: window.location.pathname })
    if (!window.Jupiter) return

    window.Jupiter.init({
      displayMode: 'integrated',
      integratedTargetId: 'jupiter-swap-modal',
      formProps: {
        initialInputMint: 'So11111111111111111111111111111111111111112',
        initialOutputMint: defaultToMint || 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
        referralAccount: '8gVQuCpkrmFTZH3ymTRUKV4meWX8gCpvZ5MmpvEzhpqj',
        referralFee: 50,
      },
    })

    return () => {
      if (window.Jupiter?.close) window.Jupiter.close()
    }
  }, [isOpen, defaultToMint, defaultToSymbol])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
      onClick={onClose}
    >
      <div
        className="rounded-2xl p-6 w-full max-w-lg mx-4"
        style={{ backgroundColor: 'var(--surface)', border: '1px solid rgba(var(--gold-rgb),0.3)' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm font-medium text-gray-200">
            Swap SOL → {defaultToSymbol || 'USDC'}
          </div>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray.400 transition-colors text-xl"
          >
            ✕
          </button>
        </div>

        <div className="rounded-xl" style={{ border: '1px solid rgba(var(--gold-rgb),0.2)', overflow: 'visible' }}>
          <div id="jupiter-swap-modal" style={{ minHeight: '500px', height: '500px', overflow: 'visible' }} />
        </div>

        <div className="text-center text-xs text-gray-600 mt-3">
          Powered by Jupiter — best prices across all Solana DEXs
        </div>
      </div>
    </div>
  )
}