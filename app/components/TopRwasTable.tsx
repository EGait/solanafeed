'use client'

import { useState, useEffect, useCallback } from 'react'
import { track } from '../lib/analytics'

type Filter = 'all' | 'stocks' | 'etfs' | 'metals' | 'rwas'
type Timeframe = 'volume24h' | 'volume30d'

interface RwaRow {
  assetId: string
  name: string | null
  symbol: string | null
  list: string
  price: number | null
  volume24h: number | null
  volume30d: number | null
  marketCap: number | null
  change1h: number | null
  change24h: number | null
}

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'stocks', label: 'Stocks' },
  { key: 'etfs', label: 'ETFs' },
  { key: 'metals', label: 'Metals' },
  { key: 'rwas', label: 'Treasuries & Funds' },
]

// Label for the Type column, by curated list id.
const TYPE_LABEL: Record<string, string> = {
  stocks: 'Stock',
  etfs: 'ETF',
  metals: 'Metal',
  rwas: 'Treasury / Fund',
}

const TIMEFRAMES: { key: Timeframe; label: string }[] = [
  { key: 'volume24h', label: '24H' },
  { key: 'volume30d', label: '30D' },
]

function formatUsd(n: number | null) {
  if (n == null) return '—'
  if (n >= 1_000_000_000_000) return `$${(n / 1_000_000_000_000).toFixed(2)}T`
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(2)}B`
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}K`
  return `$${n.toFixed(2)}`
}

function formatPrice(n: number | null) {
  if (n == null || n === 0) return '—'
  if (n < 0.01) return `$${n.toFixed(6)}`
  if (n < 1) return `$${n.toFixed(4)}`
  return `$${n.toFixed(2)}`
}

function Change({ value }: { value: number | null }) {
  if (value == null) return <span className="text-gray-600">—</span>
  const positive = value >= 0
  return (
    <span style={{ color: positive ? 'var(--up)' : 'var(--down)' }}>
      {positive ? '+' : ''}{value.toFixed(2)}%
    </span>
  )
}

function Toggle<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { key: T; label: string }[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <div className="flex flex-wrap gap-1 rounded-lg p-1" style={{ backgroundColor: 'rgba(var(--gold-rgb),0.06)' }}>
      {options.map((o) => (
        <button
          key={o.key}
          onClick={() => onChange(o.key)}
          className={`text-xs px-3 py-1.5 rounded-md font-medium transition-colors ${
            value === o.key ? '' : 'text-gray-500'
          }`}
          style={value === o.key ? { backgroundColor: 'var(--gold)', color: 'var(--bg)' } : undefined}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

export default function TopRwasTable() {
  const [filter, setFilter] = useState<Filter>('all')
  const [timeframe, setTimeframe] = useState<Timeframe>('volume24h')
  const [assets, setAssets] = useState<RwaRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [updatedAt, setUpdatedAt] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch('/api/rwa-volume')
      const data = await res.json()
      if (data.error) {
        setError(true)
      } else {
        setAssets(data.assets ?? [])
        setUpdatedAt(data.updatedAt ?? null)
        setError(false)
      }
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const first = setTimeout(fetchData, 0) // first load, outside the effect body
    const interval = setInterval(fetchData, 5 * 60 * 1000) // refresh every 5 min
    return () => {
      clearTimeout(first)
      clearInterval(interval)
    }
  }, [fetchData])

  const tfLabel = TIMEFRAMES.find((t) => t.key === timeframe)?.label
  const rows = assets
    .filter((a) => filter === 'all' || a.list === filter)
    .filter((a) => (a[timeframe] ?? 0) > 0)
    .sort((a, b) => (b[timeframe] ?? 0) - (a[timeframe] ?? 0))
    .slice(0, 10)

  return (
    <div className="px-6 py-12 border-b" style={{ borderColor: 'rgba(var(--gold-rgb),0.2)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-1 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="text-xs font-medium uppercase tracking-widest" style={{ color: 'var(--gold)' }}>
              Top Solana RWAs by Volume
            </div>
            <span
              className="text-[10px] px-2 py-0.5 rounded-full border"
              style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)', borderColor: 'rgba(var(--gold-rgb),0.3)', color: 'var(--gold)' }}
            >
              Live
            </span>
          </div>
          <Toggle
            options={TIMEFRAMES}
            value={timeframe}
            onChange={(v) => {
              setTimeframe(v)
              track('rwa_table_filter', { timeframe: v })
            }}
          />
        </div>

        <p className="text-xs text-gray-600 mb-4">
          Tokenized real world assets on Solana, ranked by trading volume. Data updates every few minutes.
          {updatedAt && ` Last updated ${new Date(updatedAt).toLocaleTimeString()}.`}
        </p>

        <div className="mb-5">
          <Toggle
            options={FILTERS}
            value={filter}
            onChange={(v) => {
              setFilter(v)
              track('rwa_table_filter', { filter: v })
            }}
          />
        </div>

        {loading ? (
          <div className="rounded-lg border px-6 py-10 text-center text-sm text-gray-500" style={{ borderColor: 'rgba(var(--gold-rgb),0.2)' }}>
            Loading live data…
          </div>
        ) : error || assets.length === 0 ? (
          <div className="rounded-lg border px-6 py-10 text-center text-sm text-gray-500" style={{ borderColor: 'rgba(var(--gold-rgb),0.2)' }}>
            Live data isn&apos;t available right now. Check back soon.
          </div>
        ) : rows.length === 0 ? (
          <div className="rounded-lg border px-6 py-10 text-center text-sm text-gray-500" style={{ borderColor: 'rgba(var(--gold-rgb),0.2)' }}>
            No trading volume in this group for this time range.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-600 border-b" style={{ borderColor: 'rgba(var(--gold-rgb),0.15)' }}>
                  <th className="py-2 pr-3 font-medium">#</th>
                  <th className="py-2 pr-3 font-medium">Asset</th>
                  <th className="py-2 pr-3 font-medium">Type</th>
                  <th className="py-2 pr-3 font-medium text-right">Price</th>
                  <th className="py-2 pr-3 font-medium text-right">1H</th>
                  <th className="py-2 pr-3 font-medium text-right">24H</th>
                  <th className="py-2 pr-3 font-medium text-right">{tfLabel} Volume</th>
                  <th className="py-2 pr-0 font-medium text-right">Market Cap</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((a, i) => (
                  <tr
                    key={a.assetId}
                    className="border-b transition-colors hover:bg-[rgba(var(--ink-rgb),0.03)]"
                    style={{ borderColor: 'rgba(var(--gold-rgb),0.08)' }}
                  >
                    <td className="py-2.5 pr-3 text-gray-600">{i + 1}</td>
                    <td className="py-2.5 pr-3 whitespace-nowrap">
                      <span className="font-medium text-gray-200">{a.symbol ?? '—'}</span>
                      {a.name && <span className="text-gray-600"> {a.name}</span>}
                    </td>
                    <td className="py-2.5 pr-3 text-gray-500 text-xs whitespace-nowrap">{TYPE_LABEL[a.list] ?? '—'}</td>
                    <td className="py-2.5 pr-3 text-right text-gray-300">{formatPrice(a.price)}</td>
                    <td className="py-2.5 pr-3 text-right font-medium"><Change value={a.change1h} /></td>
                    <td className="py-2.5 pr-3 text-right font-medium"><Change value={a.change24h} /></td>
                    <td className="py-2.5 pr-3 text-right text-gray-300">{formatUsd(a[timeframe])}</td>
                    <td className="py-2.5 pr-0 text-right text-gray-500">{formatUsd(a.marketCap)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p className="text-[10px] text-gray-700 mt-4">
          Data from Tokens.xyz (Solana Foundation). Volume adds up every token version of an asset. Figures can lag onchain activity by a few minutes. Not financial advice.
        </p>
      </div>
    </div>
  )
}
