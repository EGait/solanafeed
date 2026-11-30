'use client'

// Startup Discovery: curated Solana startup tokens with research signals.
// List lives in app/data/research.ts (discovery). GitHub data loads only when a
// row is opened, so the page never fires dozens of GitHub calls at once.

import { useState } from 'react'
import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import StartupResearch from '../components/StartupResearch'
import { projects } from '../data/projects'
import { discovery, research } from '../data/research'

type Filter = 'All' | 'GitHub verified' | 'Founders reviewed'

const pill = { backgroundColor: 'rgba(var(--gold-rgb),0.1)', color: 'var(--gold)' }

export default function DiscoveryPage() {
  const [open, setOpen] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<Filter>('All')

  const q = search.toLowerCase()
  const list = discovery
    .filter((d) => d.name.toLowerCase().includes(q) || d.token.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))
    .filter((d) => {
      const r = research[d.slug]
      if (filter === 'GitHub verified') return !!r?.github
      if (filter === 'Founders reviewed') return (r?.founders?.length ?? 0) > 0
      return true
    })

  const filters: Filter[] = ['All', 'GitHub verified', 'Founders reviewed']

  return (
    <main className="bg-[var(--bg)] min-h-screen text-gray-100">
      <Navbar />

      <div className="px-6 md:px-8 py-12 border-b text-center" style={{ borderColor: 'rgba(var(--gold-rgb),0.2)' }}>
        <div
          className="inline-block text-xs px-3 py-1 rounded-full mb-4 border"
          style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)', borderColor: 'rgba(var(--gold-rgb),0.3)', color: 'var(--gold)' }}
        >
          In progress
        </div>
        <h1 className="text-3xl md:text-4xl font-medium mb-3">
          Startup <span style={{ color: 'var(--gold)' }}>Discovery</span>
        </h1>
        <p className="text-gray-500 text-sm max-w-md mx-auto">
          Research Solana startup tokens by who built them, what they shipped, and how active their code is.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-6 md:px-8 py-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-3">
          <input
            type="text"
            placeholder="Search by name, token, or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 rounded-xl px-4 py-2.5 text-sm text-gray-200 outline-none placeholder-gray-600 bg-[rgba(var(--ink-rgb),0.04)]"
            style={{ border: '1px solid rgba(var(--gold-rgb),0.2)' }}
          />
          <div className="flex gap-2 flex-wrap">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="text-xs px-4 py-2 rounded-lg transition-colors"
                style={
                  filter === f
                    ? { backgroundColor: 'rgba(var(--gold-rgb),0.2)', border: '1px solid rgba(var(--gold-rgb),0.5)', color: 'var(--gold)' }
                    : { border: '1px solid rgba(var(--gold-rgb),0.15)', color: 'var(--muted)' }
                }
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs text-gray-600 mb-6">
          Every token here is listed in the Solana Foundation token registry. Inclusion is not an endorsement.
        </p>

        {list.length === 0 && <p className="text-sm text-gray-500 text-center py-12">No startups match.</p>}

        <div className="flex flex-col gap-3">
          {list.map((d) => {
            const r = research[d.slug]
            const isOpen = open === d.slug
            const profile = d.hasProfile ? projects.find((p) => p.slug === d.slug) : undefined
            const products = profile?.products?.length
              ? profile.products
              : d.products.map((name) => ({ name, description: '' }))
            return (
              <div key={d.slug}>
                <button
                  onClick={() => setOpen(isOpen ? null : d.slug)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center gap-3 rounded-xl p-4 text-left transition-opacity hover:opacity-90"
                  style={{ backgroundColor: 'rgba(var(--gold-rgb),0.04)', border: '1px solid rgba(var(--gold-rgb),0.2)' }}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-200">{d.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded" style={pill}>{d.token}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{d.summary}</div>
                    <div className="text-xs text-gray-600 mt-0.5">{d.category}</div>
                  </div>
                  <div className="hidden sm:flex gap-2">
                    {r?.github && <span className="text-xs px-2 py-0.5 rounded" style={pill}>GitHub</span>}
                    {(r?.founders?.length ?? 0) > 0 && <span className="text-xs px-2 py-0.5 rounded" style={pill}>Founders</span>}
                  </div>
                  <span className="text-gray-500 text-sm">{isOpen ? '−' : '+'}</span>
                </button>

                {isOpen && (
                  <div className="mt-3">
                    <StartupResearch slug={d.slug} name={d.name} products={products} />
                    <div className="flex gap-4">
                      <a href={d.website} target="_blank" rel="noopener noreferrer" className="text-xs hover:opacity-80" style={{ color: 'var(--gold)' }}>
                        Website →
                      </a>
                      {profile && (
                        <Link href={`/projects/${d.slug}`} className="text-xs hover:opacity-80" style={{ color: 'var(--gold)' }}>
                          Full {d.name} profile →
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <Footer />
    </main>
  )
}
