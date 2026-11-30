'use client'

// Startup research box for project pages.
// Signals: live public code activity (GitHub), shipped products, founders.
// Founders and milestones only appear once E approves them in app/data/research.ts.

import { useEffect, useState } from 'react'
import { research } from '../data/research'
import type { CodeActivity } from '../lib/github'
import { track } from '../lib/analytics'

type Product = { name: string; description: string }

type State =
  | { kind: 'loading' }
  | { kind: 'ok'; data: CodeActivity }
  | { kind: 'unavailable' }

const card = { backgroundColor: 'rgba(var(--gold-rgb),0.04)', border: '1px solid rgba(var(--gold-rgb),0.2)' }
const tile = { backgroundColor: 'rgba(var(--gold-rgb),0.05)', border: '1px solid rgba(var(--gold-rgb),0.15)' }

function timeAgo(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5)
  if (days <= 0) return 'Today'
  if (days === 1) return '1 day ago'
  if (days < 60) return `${days} days ago`
  const months = Math.floor(days / 30)
  return months < 24 ? `${months} months ago` : `${Math.floor(days / 365)} years ago`
}

function activityLabel(d: CodeActivity) {
  if (d.commits >= 100) return 'Very active'
  if (d.commits >= 20) return 'Active'
  if (d.commits > 0) return 'Quiet'
  return 'No recent public commits'
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl p-3 text-center" style={tile}>
      <div className="text-xs text-gray-600 mb-1">{label}</div>
      <div className="text-sm font-medium" style={{ color: 'var(--gold)' }}>{value}</div>
    </div>
  )
}

export default function StartupResearch({
  slug,
  name,
  products,
}: {
  slug: string
  name: string
  products: Product[]
}) {
  const entry = research[slug]
  const org = entry?.github?.org
  const [state, setState] = useState<State>({ kind: 'loading' })

  useEffect(() => {
    if (!org) return
    let cancelled = false
    fetch(`/api/code-activity?slug=${encodeURIComponent(slug)}`)
      .then((r) => r.json())
      .then((j) => {
        if (cancelled) return
        setState(j.status === 'ok' ? { kind: 'ok', data: j.data } : { kind: 'unavailable' })
      })
      .catch(() => !cancelled && setState({ kind: 'unavailable' }))
    return () => {
      cancelled = true
    }
  }, [org, slug])

  const founders = entry?.founders ?? []
  const milestones = entry?.milestones ?? []

  return (
    <div className="rounded-2xl p-6 mb-8" style={card}>
      <div className="text-xs font-medium uppercase tracking-widest mb-1" style={{ color: 'var(--gold)' }}>
        Startup Research
      </div>
      <p className="text-xs text-gray-500 mb-6">
        Signals to help you research {name}: code activity, what they have shipped, and who built it.
      </p>

      {/* Code activity */}
      <div className="mb-6">
        <div className="text-sm font-medium text-gray-200 mb-3">Code activity</div>
        {!org && (
          <p className="text-xs text-gray-500">
            No verified public GitHub found. The team may build in private repos.
          </p>
        )}
        {org && state.kind === 'loading' && <p className="text-xs text-gray-600">Loading GitHub data…</p>}
        {org && state.kind === 'unavailable' && (
          <p className="text-xs text-gray-500">GitHub data is unavailable right now. Try again later.</p>
        )}
        {state.kind === 'ok' && (
          <>
            <div className="flex items-center gap-2 mb-3">
              <span
                className="text-xs px-2 py-0.5 rounded"
                style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)', color: 'var(--gold)' }}
              >
                {activityLabel(state.data)}
              </span>
              <span className="text-xs text-gray-600">last {state.data.windowDays} days</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
              <Stat label="Commits" value={`${state.data.commits}${state.data.commitsCapped ? '+' : ''}`} />
              <Stat label="Contributors" value={String(state.data.contributors)} />
              <Stat label="Active repos" value={`${state.data.activeRepos} of ${state.data.publicRepos}`} />
              <Stat label="Last update" value={state.data.lastPush ? timeAgo(state.data.lastPush) : 'None'} />
            </div>
            {state.data.languages.length > 0 && (
              <p className="text-xs text-gray-500 mb-1">Main languages: {state.data.languages.join(', ')}</p>
            )}
            <p className="text-xs text-gray-600 mb-2">
              Commits and contributors count the {state.data.sampledRepos.length} most recently updated repos.
              Many teams also build in private repos, so low public activity does not prove low activity.
            </p>
            <a
              href={state.data.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('research_github_click', { project: slug })}
              className="text-xs hover:opacity-80"
              style={{ color: 'var(--gold)' }}
            >
              View github.com/{state.data.org} →
            </a>
            {entry?.github?.verifiedVia && (
              <span className="text-xs text-gray-600 ml-2">Verified: {entry.github.verifiedVia}</span>
            )}
          </>
        )}
      </div>

      {/* Shipped */}
      <div className="mb-6">
        <div className="text-sm font-medium text-gray-200 mb-3">Shipped products</div>
        {products.length > 0 ? (
          <p className="text-xs text-gray-500">
            {products.length} live {products.length === 1 ? 'product' : 'products'}: {products.map((p) => p.name).join(', ')}.
          </p>
        ) : (
          <p className="text-xs text-gray-500">No products listed yet.</p>
        )}
        {milestones.length > 0 && (
          <ul className="mt-3 flex flex-col gap-2">
            {milestones.map((m) => (
              <li key={m.date + m.label} className="text-xs text-gray-400">
                <span className="text-gray-600 mr-2">{m.date}</span>
                {m.label}{' '}
                <a href={m.source} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--gold)' }}>
                  source
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Founders */}
      <div className="mb-6">
        <div className="text-sm font-medium text-gray-200 mb-3">Founders</div>
        {founders.length === 0 ? (
          <p className="text-xs text-gray-500">Founder background is being researched. Check back soon.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {founders.map((f) => (
              <div key={f.name} className="rounded-xl p-4" style={tile}>
                <div className="text-sm font-medium text-gray-200">
                  {f.name} <span className="text-xs text-gray-600 font-normal">{f.role}</span>
                </div>
                <div className="text-xs text-gray-500 leading-relaxed mt-1">{f.background}</div>
                <a
                  href={f.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs hover:opacity-80"
                  style={{ color: 'var(--gold)' }}
                >
                  Source →
                </a>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-xs text-gray-600">
        Research signals only. This is not financial advice. Always do your own research.
      </p>
    </div>
  )
}
