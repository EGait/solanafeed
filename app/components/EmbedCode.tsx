'use client'

// "Embed" button for the rotation page: shows copy-paste iframe code.

import { useState } from 'react'
import { track } from '../lib/analytics'

const CHARTS = [
  { key: 'share', label: 'Share chart', height: 440 },
  { key: 'map', label: 'Rotation map', height: 560 },
] as const

export default function EmbedCode() {
  const [open, setOpen] = useState(false)
  const [chart, setChart] = useState<(typeof CHARTS)[number]['key']>('share')
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [copied, setCopied] = useState(false)

  const h = CHARTS.find((c) => c.key === chart)!.height
  const code = `<iframe src="https://www.solanafeed.com/embed/rotation?chart=${chart}&theme=${theme}" width="100%" height="${h}" style="border:0;border-radius:12px;max-width:820px" loading="lazy" title="Solana Sector Rotation by SolanaFeed"></iframe>`

  const pill = (on: boolean) => ({
    borderColor: on ? 'var(--gold)' : 'rgba(var(--gold-rgb),0.25)',
    color: on ? 'var(--gold)' : undefined,
  })

  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="text-xs px-3 py-1.5 rounded-lg border hover:opacity-80 transition-opacity"
        style={{ borderColor: 'rgba(var(--gold-rgb),0.4)', color: 'var(--gold)' }}
        aria-expanded={open}
      >
        {'</>'} Embed
      </button>
      {open && (
        <div className="mt-3 rounded-xl p-4 text-xs" style={{ border: '1px solid rgba(var(--gold-rgb),0.2)', backgroundColor: 'rgba(var(--gold-rgb),0.04)' }}>
          <p className="text-gray-400 mb-3">Put this live chart on your site or newsletter. It updates on its own.</p>
          <div className="flex flex-wrap gap-2 mb-3">
            {CHARTS.map((c) => (
              <button key={c.key} onClick={() => setChart(c.key)} className="px-2.5 py-1 rounded-md border text-gray-400" style={pill(chart === c.key)}>
                {c.label}
              </button>
            ))}
            <span className="w-2" />
            {(['dark', 'light'] as const).map((t) => (
              <button key={t} onClick={() => setTheme(t)} className="px-2.5 py-1 rounded-md border text-gray-400 capitalize" style={pill(theme === t)}>
                {t}
              </button>
            ))}
          </div>
          <pre className="whitespace-pre-wrap break-all rounded-lg p-3 text-[11px] text-gray-300" style={{ backgroundColor: 'var(--inset)' }}>
            {code}
          </pre>
          <button
            onClick={async () => {
              await navigator.clipboard.writeText(code)
              setCopied(true)
              track('embed_copy', { chart, theme })
              setTimeout(() => setCopied(false), 2000)
            }}
            className="mt-3 px-3 py-1.5 rounded-lg font-medium"
            style={{ backgroundColor: 'var(--gold)', color: 'var(--bg)' }}
          >
            {copied ? 'Copied' : 'Copy code'}
          </button>
        </div>
      )}
    </div>
  )
}
