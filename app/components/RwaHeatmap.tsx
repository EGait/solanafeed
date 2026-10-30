'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { track } from '../lib/analytics'

// RWA heatmap. Tile size is trading volume, tile color is the 24h price change.
// Reuses /api/rwa-volume (Tokens.xyz curated lists), so it costs no extra API calls.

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
  change24h: number | null
}

type Tile = RwaRow & { value: number; other?: number }
type Rect = { x: number; y: number; w: number; h: number }

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'stocks', label: 'Stocks' },
  { key: 'etfs', label: 'ETFs' },
  { key: 'metals', label: 'Metals' },
  { key: 'rwas', label: 'Treasuries & Funds' },
]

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

const MAX_TILES = 30 // the rest fold into one "Other" tile
const FULL_COLOR_AT = 5 // a 5% move gets the strongest color

function formatUsd(n: number | null) {
  if (n == null) return '—'
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(2)}B`
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}K`
  return `$${n.toFixed(2)}`
}

function formatPrice(n: number | null) {
  if (n == null || n === 0) return '—'
  if (n < 1) return `$${n.toFixed(4)}`
  return `$${n.toFixed(2)}`
}

function formatChange(n: number | null) {
  if (n == null) return '—'
  return `${n >= 0 ? '+' : ''}${n.toFixed(2)}%`
}

// Diverging color: neutral surface at 0%, stronger up/down color as the move grows.
function tileColor(change: number | null) {
  if (change == null || Math.abs(change) < 0.05) return 'var(--surface-2)'
  const strength = Math.min(Math.abs(change) / FULL_COLOR_AT, 1)
  const pct = Math.round(12 + strength * 43)
  return `color-mix(in srgb, ${change > 0 ? 'var(--up)' : 'var(--down)'} ${pct}%, var(--surface-2))`
}

// Squarified treemap. Values must be sorted largest first.
function worst(row: number[], side: number) {
  const sum = row.reduce((a, b) => a + b, 0)
  const max = Math.max(...row)
  const min = Math.min(...row)
  return Math.max((side * side * max) / (sum * sum), (sum * sum) / (side * side * min))
}

function squarify(values: number[], box: Rect): Rect[] {
  const total = values.reduce((a, b) => a + b, 0)
  if (total <= 0 || box.w <= 0 || box.h <= 0) return []
  const areas = values.map((v) => (v / total) * box.w * box.h)
  const out: Rect[] = []
  let { x, y, w, h } = box
  let row: number[] = []

  const placeRow = () => {
    const sum = row.reduce((a, b) => a + b, 0)
    if (w >= h) {
      const colW = sum / h
      let cy = y
      for (const a of row) {
        out.push({ x, y: cy, w: colW, h: a / colW })
        cy += a / colW
      }
      x += colW
      w -= colW
    } else {
      const rowH = sum / w
      let cx = x
      for (const a of row) {
        out.push({ x: cx, y, w: a / rowH, h: rowH })
        cx += a / rowH
      }
      y += rowH
      h -= rowH
    }
    row = []
  }

  let i = 0
  while (i < areas.length) {
    const side = Math.min(w, h)
    if (row.length === 0 || worst([...row, areas[i]], side) <= worst(row, side)) {
      row.push(areas[i])
      i++
    } else {
      placeRow()
    }
  }
  if (row.length) placeRow()
  return out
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

// home: full-width section styling to match the other home page blocks.
export default function RwaHeatmap({ home = false }: { home?: boolean }) {
  const [filter, setFilter] = useState<Filter>('all')
  const [timeframe, setTimeframe] = useState<Timeframe>('volume24h')
  const [assets, setAssets] = useState<RwaRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const [width, setWidth] = useState(0)
  const boxRef = useRef<HTMLDivElement>(null)

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch('/api/rwa-volume')
      const data = await res.json()
      if (data.error) {
        setError(true)
      } else {
        setAssets(data.assets ?? [])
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

  // Track the box width so tiles re-layout on resize and rotation.
  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const ranked = assets
    .filter((a) => filter === 'all' || a.list === filter)
    .map((a) => ({ ...a, value: a[timeframe] ?? 0 }))
    .filter((a) => a.value > 0)
    .sort((a, b) => b.value - a.value)

  const tiles: Tile[] = ranked.slice(0, MAX_TILES)
  const rest = ranked.slice(MAX_TILES)
  if (rest.length) {
    tiles.push({
      assetId: '__other',
      name: `${rest.length} smaller assets`,
      symbol: 'Other',
      list: '',
      price: null,
      volume24h: null,
      volume30d: null,
      change24h: null,
      value: rest.reduce((sum, a) => sum + a.value, 0),
      other: rest.length,
    })
  }

  const height = width < 640 ? 380 : 440
  const rects = squarify(tiles.map((t) => t.value), { x: 0, y: 0, w: width, h: height })
  const active = tiles.find((t) => t.assetId === selected) ?? null
  const tfLabel = TIMEFRAMES.find((t) => t.key === timeframe)?.label

  const emptyBox = (text: string) => (
    <div className="rounded-lg border px-6 py-10 text-center text-sm text-gray-500" style={{ borderColor: 'rgba(var(--gold-rgb),0.2)' }}>
      {text}
    </div>
  )

  return (
    <div
      className={home ? 'px-6 py-12 border-b' : 'mb-12'}
      style={home ? { borderColor: 'rgba(var(--gold-rgb),0.2)' } : undefined}
    >
    <div ref={boxRef} className={home ? 'max-w-7xl mx-auto' : undefined}>
      <div className="flex items-center justify-between gap-3 flex-wrap mb-1">
        <div className="flex items-center gap-3">
          {home ? (
            <h2 className="text-xs font-medium uppercase tracking-widest" style={{ color: 'var(--gold)' }}>
              Solana RWA Heatmap
            </h2>
          ) : (
            <h2 className="text-lg font-medium text-gray-200">RWA Market Heatmap</h2>
          )}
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
            track('rwa_heatmap_filter', { timeframe: v })
          }}
        />
      </div>

      <p className="text-xs text-gray-600 mb-4">
        Bigger tiles had more {tfLabel} trading volume. Color shows the 24h price move. Tap a tile for details.
      </p>

      <div className="mb-4">
        <Toggle
          options={FILTERS}
          value={filter}
          onChange={(v) => {
            setFilter(v)
            setSelected(null)
            track('rwa_heatmap_filter', { filter: v })
          }}
        />
      </div>

      {loading ? (
        emptyBox('Loading live data…')
      ) : error || assets.length === 0 ? (
        emptyBox('Live data isn’t available right now. Check back soon.')
      ) : tiles.length === 0 ? (
        emptyBox('No trading volume in this group for this time range.')
      ) : (
        <>
          <div className="relative w-full rounded-lg overflow-hidden" style={{ height }}>
            {rects.map((r, i) => {
              const t = tiles[i]
              const showLabel = r.w > 44 && r.h > 26
              const showChange = r.w > 56 && r.h > 46
              const big = r.w > 140 && r.h > 90
              const isActive = t.assetId === selected
              return (
                <button
                  key={t.assetId}
                  onClick={() => {
                    setSelected(isActive ? null : t.assetId)
                    if (!isActive && !t.other) track('rwa_heatmap_tile', { token: t.symbol ?? '' })
                  }}
                  aria-label={`${t.symbol ?? 'Unknown'}: ${formatUsd(t.value)} ${tfLabel} volume, ${formatChange(t.change24h)} in 24 hours`}
                  className="absolute overflow-hidden text-left transition-opacity hover:opacity-85"
                  style={{
                    left: r.x + 1,
                    top: r.y + 1,
                    width: Math.max(r.w - 2, 0),
                    height: Math.max(r.h - 2, 0),
                    backgroundColor: tileColor(t.change24h),
                    borderRadius: 4,
                    outline: isActive ? '2px solid var(--gold)' : undefined,
                    outlineOffset: -2,
                  }}
                >
                  {showLabel && (
                    <div className={big ? 'p-3' : 'p-1.5'}>
                      <div className={`font-medium text-gray-100 truncate ${big ? 'text-base' : 'text-xs'}`}>
                        {t.symbol ?? '—'}
                      </div>
                      {showChange && (
                        <div className={`text-gray-300 truncate ${big ? 'text-sm' : 'text-[10px]'}`}>
                          {t.other ? formatUsd(t.value) : formatChange(t.change24h)}
                        </div>
                      )}
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          {/* Color legend */}
          <div className="flex items-center gap-2 mt-3 text-[10px] text-gray-600">
            <span>-{FULL_COLOR_AT}%</span>
            <div className="flex h-2 flex-1 max-w-[220px] rounded-full overflow-hidden">
              {[-5, -3, -1.5, 0, 1.5, 3, 5].map((c) => (
                <div key={c} className="flex-1" style={{ backgroundColor: tileColor(c) }} />
              ))}
            </div>
            <span>+{FULL_COLOR_AT}%</span>
            <span className="ml-1">24h change</span>
          </div>

          {/* Details for the tapped tile */}
          {active && (
            <div
              className="rounded-lg border p-4 mt-4 text-sm"
              style={{ borderColor: 'rgba(var(--gold-rgb),0.2)', backgroundColor: 'rgba(var(--gold-rgb),0.04)' }}
            >
              <div className="flex items-baseline justify-between gap-2 mb-2">
                <span className="font-medium" style={{ color: 'var(--gold)' }}>{active.symbol ?? '—'}</span>
                <span className="text-xs text-gray-500">{active.other ? 'Grouped' : TYPE_LABEL[active.list] ?? '—'}</span>
              </div>
              {active.name && <div className="text-gray-300 mb-3">{active.name}</div>}
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div>
                  <div className="text-gray-600 mb-0.5">Price</div>
                  <div className="text-gray-300">{formatPrice(active.price)}</div>
                </div>
                <div>
                  <div className="text-gray-600 mb-0.5">24H change</div>
                  <div
                    style={
                      active.change24h == null
                        ? undefined
                        : { color: active.change24h >= 0 ? 'var(--up)' : 'var(--down)' }
                    }
                    className={active.change24h == null ? 'text-gray-600' : ''}
                  >
                    {formatChange(active.change24h)}
                  </div>
                </div>
                <div>
                  <div className="text-gray-600 mb-0.5">{tfLabel} volume</div>
                  <div className="text-gray-300">{formatUsd(active.value)}</div>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      <p className="text-[10px] text-gray-700 mt-4">
        Data from Tokens.xyz (Solana Foundation). Volume adds up every token version of an asset. Not financial advice.
      </p>
    </div>
    </div>
  )
}
