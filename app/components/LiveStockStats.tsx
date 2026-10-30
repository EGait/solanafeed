'use client'

// components/LiveStockStats.tsx
// Drop <LiveStockStats mint={s.mint} /> inside each stock card on /rwas.
// All cards share one request to /api/rwa-live.
import { useEffect, useState } from 'react'

type Stock = {
  mint: string
  status: 'verified' | 'unlisted' | 'unavailable'
  price?: number | null
  change24h?: number | null
  volume24h?: number | null
  liquidity?: number | null
}

let pending: Promise<Stock[]> | null = null

function load(): Promise<Stock[]> {
  if (!pending) {
    pending = fetch('/api/rwa-live')
      .then((r) => r.json())
      .then((d) => d.stocks ?? [])
      .catch(() => [])
  }
  return pending
}

function usd(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}K`
  return `$${n.toFixed(2)}`
}

export default function LiveStockStats({ mint }: { mint: string }) {
  const [s, setS] = useState<Stock | null>(null)

  useEffect(() => {
    load().then((list) => setS(list.find((x) => x.mint === mint) ?? null))
  }, [mint])

  if (!s || s.status === 'unavailable') return null

  if (s.status === 'unlisted') {
    return (
      <div className="text-[10px] mb-3" style={{ color: 'var(--down)' }}>
        Not found in the Tokens registry. Verify this address before trading.
      </div>
    )
  }

  const change = s.change24h
  return (
    <div className="mb-3">
      <div className="text-[10px] mb-1" style={{ color: 'var(--gold)' }}>
        ✓ Listed in the Solana Foundation Tokens registry
      </div>
      <div className="text-[11px] text-gray-500 flex flex-wrap gap-x-3">
        {s.price != null && s.price > 0 && <span>${s.price.toFixed(2)}</span>}
        {change != null && s.price != null && s.price > 0 && (
          <span style={{ color: change >= 0 ? 'var(--up)' : 'var(--down)' }}>
            {change >= 0 ? '+' : ''}{change.toFixed(2)}% 24h
          </span>
        )}
        {s.volume24h != null && s.volume24h > 0 && <span>Vol {usd(s.volume24h)}</span>}
        {s.liquidity != null && s.liquidity > 0 && <span>Liq {usd(s.liquidity)}</span>}
      </div>
    </div>
  )
}
