'use client'

// Momentum quadrant ("Rotation Map"). Each sector is a dot with a 10-day trail.
// Right = gaining share vs the 7-sector total over 4 weeks. Up = that is speeding up.
// Math lives in app/lib/rotation-math.ts (computeQuadrant). Dot colors match the
// share chart (--series-N), so a sector keeps one color everywhere.

import { useEffect, useRef, useState } from 'react'
import { track } from '../lib/analytics'
import type { QuadrantDay } from '../lib/rotation-math'

type SectorRef = { id: string; name: string }

const TRAIL = 10
const short = (name: string) => name.replace(' and tokenized stocks', '').replace(' and agents', '')
const fmtDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
const signed = (n: number) => `${n >= 0 ? '+' : ''}${n.toFixed(1)}`
const quadrant = (p: { x: number; y: number }) =>
  p.x >= 0 ? (p.y >= 0 ? 'Leading' : 'Weakening') : p.y >= 0 ? 'Improving' : 'Lagging'

// Corner tints: green leading, amber weakening, red lagging, blue improving.
const CORNERS = [
  { name: 'Improving', color: 'var(--series-1)', qx: -1, qy: 1 },
  { name: 'Leading', color: 'var(--up)', qx: 1, qy: 1 },
  { name: 'Lagging', color: 'var(--down)', qx: -1, qy: -1 },
  { name: 'Weakening', color: 'var(--series-4)', qx: 1, qy: -1 },
]

export default function QuadrantMap({ days, sectors }: { days: QuadrantDay[]; sectors: SectorRef[] }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(720)
  const [t, setT] = useState(days.length - 1)
  const [playing, setPlaying] = useState(false)
  const [hover, setHover] = useState<string | null>(null)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Play: step one day at a time, stop at the newest day.
  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => {
      setT((prev) => {
        if (prev >= days.length - 1) {
          setPlaying(false)
          return prev
        }
        return prev + 1
      })
    }, 140)
    return () => clearInterval(id)
  }, [playing, days.length])

  if (!days.length) return null

  const narrow = width < 520
  const H = narrow ? Math.round(width * 0.95) : Math.min(500, Math.round(width * 0.58))
  const m = { top: 8, right: 8, bottom: 8, left: 8 }
  const pw = width - m.left - m.right
  const ph = H - m.top - m.bottom

  // Symmetric scale around zero, fixed across all days so playback does not jump.
  let maxX = 1
  let maxY = 1
  for (const d of days)
    for (const p of Object.values(d.points)) {
      maxX = Math.max(maxX, Math.abs(p.x))
      maxY = Math.max(maxY, Math.abs(p.y))
    }
  maxX *= 1.12
  maxY *= 1.12
  const sx = (v: number) => m.left + ((v + maxX) / (2 * maxX)) * pw
  const sy = (v: number) => m.top + (1 - (v + maxY) / (2 * maxY)) * ph
  const cx = sx(0)
  const cy = sy(0)

  const day = days[t]
  const from = Math.max(0, t - TRAIL + 1)

  // Labels: right of the dot, or left if another dot sits in the way.
  // Then nudge down any label that would overlap one placed before it.
  const placed = sectors
    .map((s, i) => ({ s, i, p: day.points[s.id] }))
    .filter((l) => l.p)
    .map((l) => ({ ...l, dx: sx(l.p.x), dy: sy(l.p.y) }))
  const labels = placed
    .map((l) => {
      const w = short(l.s.name).length * 7 + 6
      const blocked = placed.some((o) => o !== l && o.dx > l.dx && o.dx < l.dx + 12 + w && Math.abs(o.dy - l.dy) < 10)
      const left = blocked || l.dx + 12 + w > m.left + pw
      return { ...l, left, w, lx: left ? l.dx - 9 : l.dx + 9, ly: l.dy + 4 }
    })
    .sort((a, b) => a.ly - b.ly)
  for (let a = 1; a < labels.length; a++)
    for (let b = 0; b < a; b++) {
      const A = labels[a]
      const B = labels[b]
      const ax = A.left ? A.lx - A.w : A.lx
      const bx = B.left ? B.lx - B.w : B.lx
      if (Math.abs(A.ly - B.ly) < 13 && ax < bx + B.w && bx < ax + A.w) A.ly = B.ly + 13
    }

  const hp = hover ? day.points[hover] : null
  const hs = hover ? sectors.find((s) => s.id === hover) : null

  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <button
          onClick={() => {
            if (t >= days.length - 1) setT(Math.min(TRAIL - 1, days.length - 1))
            if (!playing) track('rotation_play', { page: window.location.pathname })
            setPlaying((p) => !p)
          }}
          className="text-xs px-3 py-1.5 rounded-lg border hover:opacity-80 transition-opacity shrink-0"
          style={{ borderColor: 'rgba(var(--gold-rgb),0.4)', color: 'var(--gold)' }}
          aria-label={playing ? 'Pause' : 'Play the last 50 days'}
        >
          <span className="flex items-center gap-1.5">
            <svg width="9" height="10" viewBox="0 0 9 10" aria-hidden="true">
              {playing ? (
                <path d="M0 0h3v10H0zM6 0h3v10H6z" fill="currentColor" />
              ) : (
                <path d="M0 0l9 5-9 5z" fill="currentColor" />
              )}
            </svg>
            {playing ? 'Pause' : 'Play'}
          </span>
        </button>
        <input
          type="range"
          min={0}
          max={days.length - 1}
          value={t}
          onChange={(e) => {
            setPlaying(false)
            setT(Number(e.target.value))
          }}
          className="flex-1 min-w-0"
          style={{ accentColor: 'var(--gold)' }}
          aria-label="Day"
        />
        <span className="text-xs text-gray-400 tabular-nums shrink-0 w-12 text-right">{fmtDate(day.date)}</span>
      </div>

      <div ref={wrap} className="relative w-full">
        <svg width={width} height={H} role="img" className="block" aria-label="Rotation map: each sector's trend and momentum against the 7-sector total. Values are in the table below.">
          {CORNERS.map((c) => {
            const x0 = c.qx > 0 ? cx : m.left
            const y0 = c.qy > 0 ? m.top : cy
            const w = c.qx > 0 ? m.left + pw - cx : cx - m.left
            const h = c.qy > 0 ? cy - m.top : m.top + ph - cy
            return (
              <g key={c.name}>
                <rect x={x0} y={y0} width={w} height={h} style={{ fill: `color-mix(in srgb, ${c.color} 7%, transparent)` }} />
                <text
                  x={c.qx > 0 ? m.left + pw - 8 : m.left + 8}
                  y={c.qy > 0 ? m.top + 16 : m.top + ph - 8}
                  textAnchor={c.qx > 0 ? 'end' : 'start'}
                  fontSize="10"
                  fontWeight="600"
                  letterSpacing="0.08em"
                  style={{ fill: c.color }}
                >
                  {c.name.toUpperCase()}
                </text>
              </g>
            )
          })}
          <rect x={m.left} y={m.top} width={pw} height={ph} fill="none" stroke="rgba(var(--ink-rgb),0.12)" />
          <line x1={cx} x2={cx} y1={m.top} y2={m.top + ph} stroke="rgba(var(--ink-rgb),0.2)" />
          <line x1={m.left} x2={m.left + pw} y1={cy} y2={cy} stroke="rgba(var(--ink-rgb),0.2)" />

          {/* Trails, oldest to newest. */}
          {sectors.map((s, i) => {
            const pts = days
              .slice(from, t + 1)
              .map((d) => d.points[s.id])
              .filter(Boolean)
            if (pts.length < 2) return null
            const dim = hover && hover !== s.id
            return (
              <polyline
                key={s.id}
                points={pts.map((p) => `${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join(' ')}
                fill="none"
                stroke={`var(--series-${i + 1})`}
                strokeWidth={2}
                strokeLinejoin="round"
                strokeLinecap="round"
                opacity={dim ? 0.15 : 0.55}
              />
            )
          })}

          {labels.map(({ s, i, p, lx, ly, left }) => {
            const dim = hover && hover !== s.id
            return (
              <g
                key={s.id}
                opacity={dim ? 0.3 : 1}
                onPointerEnter={() => setHover(s.id)}
                onPointerLeave={() => setHover(null)}
                onPointerDown={() => setHover(s.id)}
                className="cursor-default"
              >
                <circle cx={sx(p.x)} cy={sy(p.y)} r={14} fill="transparent" />
                <circle cx={sx(p.x)} cy={sy(p.y)} r={5.5} fill={`var(--series-${i + 1})`} stroke="var(--bg)" strokeWidth={2} />
                <text
                  x={lx}
                  y={ly}
                  textAnchor={left ? 'end' : 'start'}
                  fontSize="11"
                  fontWeight="500"
                  className="fill-gray-200"
                  stroke="var(--bg)"
                  strokeWidth={3}
                  paintOrder="stroke"
                >
                  {short(s.name)}
                </text>
              </g>
            )
          })}
        </svg>

        {hp && hs && (
          <div
            className="absolute pointer-events-none rounded-lg px-3 py-2 text-xs shadow-lg bg-[var(--bg)]"
            style={{
              border: '1px solid rgba(var(--gold-rgb),0.3)',
              top: Math.min(sy(hp.y) + 12, H - 80),
              ...(sx(hp.x) > width / 2 ? { right: width - sx(hp.x) + 12 } : { left: sx(hp.x) + 12 }),
            }}
          >
            <div className="text-gray-200 font-medium">{hs.name}</div>
            <div className="text-gray-500 mb-1">{quadrant(hp)} on {fmtDate(day.date)}</div>
            <div className="text-gray-400">Trend (4 weeks): <span className="text-gray-200 tabular-nums">{signed(hp.x)}%</span></div>
            <div className="text-gray-400">Momentum (1 week): <span className="text-gray-200 tabular-nums">{signed(hp.y)}</span></div>
          </div>
        )}
      </div>

      <div className="flex justify-between gap-4 mt-2 text-[11px] text-gray-500">
        <span>→ Gaining share vs the market, 4 weeks</span>
        <span>↑ Speeding up, 1 week</span>
      </div>
    </div>
  )
}
