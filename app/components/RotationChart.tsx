'use client'

// 100% stacked area chart: each sector's share of the 7-sector total, week by week.
// Hover or tap shows that week's numbers. Colors are --series-N in globals.css,
// assigned in the fixed sector order so a sector always keeps its color.

import { useEffect, useRef, useState } from 'react'

type Week = { end: string; share: Record<string, number> }
type SectorRef = { id: string; name: string }

const fmtDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
const pct = (x: number) => `${(x * 100).toFixed(1)}%`
export const seriesColor = (i: number) => `var(--series-${i + 1})`

export default function RotationChart({ weeks, sectors }: { weeks: Week[]; sectors: SectorRef[] }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(720)
  const [hover, setHover] = useState<number | null>(null)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const narrow = width < 520
  const H = narrow ? 240 : 300
  const m = { top: 8, right: narrow ? 8 : 112, bottom: 24, left: 36 }
  const pw = width - m.left - m.right
  const ph = H - m.top - m.bottom
  const x = (i: number) => m.left + (weeks.length > 1 ? (i / (weeks.length - 1)) * pw : 0)
  const y = (v: number) => m.top + (1 - v) * ph

  // Cumulative bands, first sector at the bottom.
  const bands = sectors.map((s, si) => {
    const lo = weeks.map((w) => sectors.slice(0, si).reduce((a, p) => a + (w.share[p.id] ?? 0), 0))
    const hi = weeks.map((w, i) => lo[i] + (w.share[s.id] ?? 0))
    return { s, si, lo, hi }
  })

  const areaPath = (lo: number[], hi: number[]) =>
    hi.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('') +
    lo
      .map((_, k) => lo.length - 1 - k)
      .map((i) => `L${x(i).toFixed(1)},${y(lo[i]).toFixed(1)}`)
      .join('') +
    'Z'

  const last = weeks.length - 1
  const tickEvery = narrow ? 4 : 2

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const i = Math.round(((e.clientX - r.left - m.left) / pw) * last)
    setHover(Math.max(0, Math.min(last, i)))
  }

  const hw = hover !== null ? weeks[hover] : null
  const tipLeft = hover !== null && x(hover) > width / 2

  return (
    <div>
      {/* Legend: always shown, so color is never the only way to tell sectors apart. */}
      <div className="flex flex-wrap gap-x-4 gap-y-1 mb-3 text-xs text-gray-400">
        {sectors.map((s, i) => (
          <span key={s.id} className="flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: seriesColor(i) }} />
            {s.name}
          </span>
        ))}
      </div>

      <div ref={wrap} className="relative w-full">
        <svg
          width={width}
          height={H}
          role="img"
          aria-label="Share of market cap by Solana sector, weekly, last 13 weeks. Numbers are in the table below."
          onPointerMove={onMove}
          onPointerDown={onMove}
          onPointerLeave={() => setHover(null)}
          className="block touch-pan-y"
        >
          {[0, 0.25, 0.5, 0.75, 1].map((t) => (
            <g key={t}>
              <line x1={m.left} x2={m.left + pw} y1={y(t)} y2={y(t)} stroke="rgba(var(--ink-rgb),0.08)" />
              <text x={m.left - 6} y={y(t) + 3.5} textAnchor="end" fontSize="10" className="fill-gray-500">
                {t * 100}%
              </text>
            </g>
          ))}

          {bands.map(({ s, si, lo, hi }) => (
            <path key={s.id} d={areaPath(lo, hi)} fill={seriesColor(si)} stroke="var(--bg)" strokeWidth={1.5} strokeLinejoin="round" />
          ))}

          {weeks.map((w, i) =>
            i % tickEvery === last % tickEvery ? (
              <text key={w.end} x={x(i)} y={H - 6} textAnchor={i === last && narrow ? 'end' : 'middle'} fontSize="10" className="fill-gray-500">
                {fmtDate(w.end)}
              </text>
            ) : null,
          )}

          {/* Direct labels at the right edge for bands tall enough to hold one. */}
          {!narrow &&
            bands.map(({ s, lo, hi }) =>
              hi[last] - lo[last] >= 0.05 ? (
                <text key={s.id} x={m.left + pw + 8} y={y((lo[last] + hi[last]) / 2) + 3.5} fontSize="11" className="fill-gray-400">
                  {s.name.split(' ')[0]} {pct(hi[last] - lo[last])}
                </text>
              ) : null,
            )}

          {hover !== null && (
            <line x1={x(hover)} x2={x(hover)} y1={m.top} y2={m.top + ph} stroke="var(--fg)" strokeOpacity={0.6} strokeWidth={1} />
          )}
        </svg>

        {hw && hover !== null && (
          <div
            className="absolute top-2 pointer-events-none rounded-lg px-3 py-2 text-xs shadow-lg bg-[var(--bg)]"
            style={{
              border: '1px solid rgba(var(--gold-rgb),0.3)',
              ...(tipLeft ? { right: width - x(hover) + 10 } : { left: x(hover) + 10 }),
            }}
          >
            <div className="text-gray-500 mb-1">Week ending {fmtDate(hw.end)}</div>
            {[...sectors.keys()].reverse().map((i) => (
              <div key={sectors[i].id} className="flex items-center gap-2 justify-between">
                <span className="flex items-center gap-1.5 text-gray-400">
                  <span className="inline-block w-2 h-2 rounded-sm" style={{ backgroundColor: seriesColor(i) }} />
                  {sectors[i].name}
                </span>
                <span className="text-gray-200 tabular-nums">{pct(hw.share[sectors[i].id] ?? 0)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
