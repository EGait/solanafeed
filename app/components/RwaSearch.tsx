'use client'

// components/RwaSearch.tsx
// Search box for the /rwas page. Add <RwaSearch /> above the stock cards.
import { useEffect, useState } from 'react'
import { track } from '../lib/analytics'

type Result = {
  mint: string
  symbol: string
  name: string | null
  group: string | null
  category: string | null
  assetClass: string | null
  valueUsd: number | null
  marketCapUsd: number | null
  registered: boolean
}

function usd(n: number | null) {
  if (n == null || n <= 0) return 'n/a'
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(2)}B`
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}K`
  return `$${n.toFixed(0)}`
}

export default function RwaSearch() {
  const [q, setQ] = useState('')
  const [results, setResults] = useState<Result[]>([])
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState(false)
  const [copied, setCopied] = useState('')

  // Reset here instead of in the effect, so short queries clear instantly.
  const onChange = (value: string) => {
    setQ(value)
    const short = value.trim().length < 2
    if (short) {
      setResults([])
      setFailed(false)
    }
    setLoading(!short)
  }

  useEffect(() => {
    const term = q.trim()
    if (term.length < 2) return
    // Ignore responses for a query the user has already changed.
    let stale = false
    const t = setTimeout(() => {
      fetch(`/api/rwa-search?q=${encodeURIComponent(term)}`)
        .then((r) => r.json())
        .then((d) => {
          if (stale) return
          setResults(d.results ?? [])
          setFailed(Boolean(d.error))
        })
        .catch(() => {
          if (!stale) setFailed(true)
        })
        .finally(() => {
          if (!stale) setLoading(false)
        })
    }, 300)
    return () => {
      stale = true
      clearTimeout(t)
    }
  }, [q])

  const copy = (mint: string, symbol: string) => {
    navigator.clipboard.writeText(mint)
    track('copy_mint', { token: symbol, placement: 'rwa_search' })
    setCopied(mint)
    setTimeout(() => setCopied(''), 1500)
  }

  return (
    <div className="mb-10">
      <input
        value={q}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search Solana RWAs by ticker, name, or mint"
        className="w-full rounded-lg border bg-transparent px-4 py-2.5 text-sm text-gray-200 placeholder-gray-600 outline-none"
        style={{ borderColor: 'rgba(var(--gold-rgb),0.3)' }}
      />

      {loading && <p className="text-xs text-gray-600 mt-3">Searching…</p>}
      {failed && <p className="text-xs text-gray-600 mt-3">Search is not available right now.</p>}

      {!loading && !failed && q.trim().length >= 2 && results.length === 0 && (
        <p className="text-xs text-gray-600 mt-3">
          No match in the registry. Not being listed is a reason to double check before trading.
        </p>
      )}

      {results.length > 0 && (
        <div className="mt-3 space-y-2">
          {results.map((r) => (
            <div
              key={r.mint}
              className="rounded-lg border p-3"
              style={{ borderColor: 'rgba(var(--gold-rgb),0.2)', backgroundColor: 'rgba(var(--gold-rgb),0.04)' }}
            >
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <span className="font-medium" style={{ color: 'var(--gold)' }}>{r.symbol}</span>
                  {r.name && <span className="text-sm text-gray-400"> {r.name}</span>}
                </div>
                <span className="text-xs text-gray-500">{usd(r.valueUsd)} on Solana</span>
              </div>
              <div className="text-[11px] text-gray-600 mt-1">
                {[r.group, r.category, r.assetClass].filter(Boolean).join(' / ')}
              </div>
              <div
                onClick={() => copy(r.mint, r.symbol)}
                className="text-[11px] text-gray-500 font-mono bg-[var(--inset)] border border-gray-800 rounded px-2 py-1 mt-2 cursor-pointer break-all"
                title="Click to copy"
              >
                {copied === r.mint ? 'Copied ✓' : r.mint}
              </div>
              <div className="flex gap-3 mt-2 text-[10px]">
                <span className="text-gray-600">{r.registered ? 'Registered asset' : 'In registry list only'}</span>
                <span
                  onClick={() => window.open(`https://solscan.io/token/${r.mint}`, '_blank', 'noopener,noreferrer')}
                  className="cursor-pointer ml-auto"
                  style={{ color: 'var(--gold)' }}
                >
                  Verify on Solscan ↗
                </span>
              </div>
            </div>
          ))}
          <p className="text-[10px] text-gray-700">
            Source: Solana Foundation Tokens registry. Values from Allium and RWA.xyz. Not financial advice.
          </p>
        </div>
      )}
    </div>
  )
}
