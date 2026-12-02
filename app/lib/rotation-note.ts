// Auto-written weekly note for the rotation page. Plain templates, no AI.
// Works for any week in the data, so the same code writes this week's note
// and the archive of past weeks. Every number comes from computeRotation and
// computeQuadrant. Describes what moved; never suggests buying or selling.

import type { QuadrantDay, QuadrantName, Sector, Week } from './rotation-math'

// Same rule as quadrantOf in rotation-math.ts. Kept here so this file has only
// type imports and also runs under plain Node (scripts/rotation-check.mts).
const quadrantOf = (p: { x: number; y: number }): QuadrantName =>
  p.x >= 0 ? (p.y >= 0 ? 'Leading' : 'Weakening') : p.y >= 0 ? 'Improving' : 'Lagging'

export type WeeklyNote = { end: string; sentences: string[] }

const pts = (n: number) => `${Math.abs(n).toFixed(1)} ${Math.abs(n).toFixed(1) === '1.0' ? 'point' : 'points'}`
const money = (n: number) => (n >= 1e9 ? `$${(n / 1e9).toFixed(1)} billion` : `$${(n / 1e6).toFixed(0)} million`)
const list = (xs: string[]) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`)

export function weeklyNote(weeks: Week[], quadrant: QuadrantDay[], sectors: Sector[], i: number): WeeklyNote | null {
  const w = weeks[i]
  const prev = weeks[i - 1]
  if (!w || !prev) return null
  const name = (id: string) => shortName(sectors.find((s) => s.id === id)?.name ?? id)
  const change = (from: Week) =>
    sectors.map((s) => ({ id: s.id, d: (w.share[s.id] - from.share[s.id]) * 100 })).sort((a, b) => b.d - a.d)
  const out: string[] = []

  // 1. This week's biggest gain and loss in share.
  const c1 = change(prev)
  const up = c1[0]
  const down = c1[c1.length - 1]
  if (up.d >= 0.05 && down.d <= -0.05) out.push(`${name(up.id)} gained the most share this week, up ${pts(up.d)}. ${name(down.id)} lost the most, down ${pts(down.d)}.`)
  else if (up.d >= 0.05) out.push(`${name(up.id)} gained the most share this week, up ${pts(up.d)}.`)
  else if (down.d <= -0.05) out.push(`${name(down.id)} lost the most share this week, down ${pts(down.d)}.`)
  else out.push('Sector shares held steady this week.')

  // 2. The four-week picture, if it tells a different story.
  const four = weeks[i - 4]
  if (four) {
    const c4 = change(four)
    const u4 = c4[0]
    const d4 = c4[c4.length - 1]
    if (u4.id !== up.id || d4.id !== down.id) {
      const parts = []
      if (u4.d >= 0.1) parts.push(`${name(u4.id)} is up ${pts(u4.d)}`)
      if (d4.d <= -0.1) parts.push(`${name(d4.id)} is down ${pts(d4.d)}`)
      if (parts.length) out.push(`Over four weeks, ${parts.join(' and ')}.`)
    } else if (u4.d >= 0.1) {
      out.push(`That extends a four-week run: ${name(u4.id)} is up ${pts(u4.d)} since ${fmt(four.end)}.`)
    }
  }

  // 3. Size of the whole basket.
  const pct = prev.total > 0 ? ((w.total - prev.total) / prev.total) * 100 : 0
  if (Math.abs(pct) >= 0.5)
    out.push(`The seven sectors together averaged ${money(w.total)}, ${pct > 0 ? 'up' : 'down'} ${Math.abs(pct).toFixed(1)}% from the week before.`)
  else out.push(`The seven sectors together averaged ${money(w.total)}, about the same as the week before.`)

  // 4. Rotation map: who changed quadrant during the week, else who is leading.
  const qNow = quadrant.find((d) => d.date === w.end)
  const qPrev = quadrant.find((d) => d.date === prev.end)
  if (qNow) {
    const q = (d: QuadrantDay, id: string): QuadrantName | null => (d.points[id] ? quadrantOf(d.points[id]) : null)
    const moves = qPrev
      ? sectors
          .map((s) => ({ s, from: q(qPrev, s.id), to: q(qNow, s.id) }))
          .filter((m) => m.from && m.to && m.from !== m.to)
          // Strongest moves first: furthest from the center of the map.
          .sort((a, b) => Math.hypot(qNow.points[b.s.id].x, qNow.points[b.s.id].y) - Math.hypot(qNow.points[a.s.id].x, qNow.points[a.s.id].y))
      : []
    if (moves.length) {
      const m = moves.slice(0, 2).map((x) => `${name(x.s.id)} moved from ${x.from} to ${x.to}`)
      out.push(`On the rotation map, ${list(m)}.`)
    } else {
      const leading = sectors.filter((s) => q(qNow, s.id) === 'Leading').map((s) => name(s.id))
      if (leading.length) out.push(`On the rotation map, ${list(leading)} ${leading.length === 1 ? 'is' : 'are'} Leading.`)
    }
  }

  return { end: w.end, sentences: out }
}

// One line on live DEX volume, for the current week only.
export function volumeSentence(
  vol: { id: string; volume24h: number }[],
  shareNow: Record<string, number>,
  sectors: Sector[],
): string | null {
  const total = vol.reduce((a, v) => a + v.volume24h, 0)
  if (total <= 0) return null
  const top = [...vol].sort((a, b) => b.volume24h - a.volume24h)[0]
  const volShare = top.volume24h / total
  const mcShare = shareNow[top.id] ?? 0
  const n = shortName(sectors.find((s) => s.id === top.id)?.name ?? top.id)
  const base = `In the last 24 hours, ${n} had the most Solana DEX volume, ${(volShare * 100).toFixed(0)}% of the total.`
  return volShare > mcShare * 2 ? `${base} That is far above its ${(mcShare * 100).toFixed(1)}% share of market cap.` : base
}

// "RWA and tokenized stocks" -> "RWA", "AI and agents" -> "AI".
export const shortName = (name: string) => name.replace(' and tokenized stocks', '').replace(' and agents', '')

function fmt(iso: string) {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
}
