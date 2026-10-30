'use client'

// components/RwaRegistryTable.tsx
// Live summary of RWAs on Solana, from the Solana Foundation registry.
// Add <RwaRegistryTable /> near the top of the /rwas page.
import { useEffect, useState } from 'react'

type Row = {
  mint: string
  symbol: string
  name: string | null
  category: string | null
  valueUsd: number | null
  marketCapUsd: number | null
}

type Data = {
  totalValueUsd: number
  count: number
  byCategory: { category: string; valueUsd: number; count: number }[]
  top: Row[]
  syncedAt: number | null
}

function usd(n: number | null) {
  if (n == null || n <= 0) return 'n/a'
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(2)}B`
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}K`
  return `$${n.toFixed(0)}`
}

export default function RwaRegistryTable() {
  const [data, setData] = useState<Data | null>(null)

  useEffect(() => {
    fetch('/api/rwa-registry')
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData(null))
  }, [])

  if (!data || data.count === 0) return null

  return (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-1">
        <h2 className="text-lg font-medium text-gray-200">Solana RWA Registry</h2>
        <span
          className="text-[10px] px-2 py-0.5 rounded-full border"
          style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)', borderColor: 'rgba(var(--gold-rgb),0.3)', color: 'var(--gold)' }}
        >
          Live
        </span>
      </div>

      <p className="text-sm text-gray-400 mb-4">
        <span style={{ color: 'var(--gold)' }}>{usd(data.totalValueUsd)}</span> in tokenized real world assets
        across {data.count} registered assets, not counting stablecoins.
      </p>

      <div className="flex flex-wrap gap-2 mb-5">
        {data.byCategory.slice(0, 6).map((c) => (
          <span
            key={c.category}
            className="text-[11px] px-2 py-1 rounded-full border border-gray-800 text-gray-400"
          >
            {c.category} {usd(c.valueUsd)}
          </span>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-gray-600 border-b" style={{ borderColor: 'rgba(var(--gold-rgb),0.15)' }}>
              <th className="py-2 pr-3 font-medium">#</th>
              <th className="py-2 pr-3 font-medium">Asset</th>
              <th className="py-2 pr-3 font-medium">Category</th>
              <th className="py-2 pr-3 font-medium text-right">Value on Solana</th>
              <th className="py-2 pr-0 font-medium text-right">Market cap</th>
            </tr>
          </thead>
          <tbody>
            {data.top.map((r, i) => (
              <tr key={r.mint} className="border-b" style={{ borderColor: 'rgba(var(--gold-rgb),0.08)' }}>
                <td className="py-2.5 pr-3 text-gray-600">{i + 1}</td>
                <td className="py-2.5 pr-3">
                  <span className="font-medium text-gray-200">{r.symbol}</span>
                  {r.name && <span className="text-gray-600"> {r.name}</span>}
                </td>
                <td className="py-2.5 pr-3 text-gray-500 text-xs">{r.category ?? ''}</td>
                <td className="py-2.5 pr-3 text-right text-gray-300">{usd(r.valueUsd)}</td>
                <td className="py-2.5 pr-0 text-right text-gray-500">{usd(r.marketCapUsd)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-[10px] text-gray-700 mt-3">
        Source: Solana Foundation Tokens registry. Values from Allium, with RWA.xyz as a fallback. Market cap from
        CoinGecko. Being listed does not mean an asset is available to US users or safe to trade. Not financial advice.
      </p>
    </div>
  )
}
