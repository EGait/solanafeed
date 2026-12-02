'use client'

import { useEffect, useRef, useState } from 'react'
import ThemeToggle from './ThemeToggle'
import { track } from '../lib/analytics'

const link = 'text-sm text-gray-500 hover:text-yellow-400 transition-colors'
const mobileLink = 'text-sm text-gray-400 hover:text-yellow-400 transition-colors'

// Token list pages grouped under one "Markets" menu.
const markets = [
  { href: '/lsts', label: 'LSTs', note: 'Liquid staking tokens' },
  { href: '/stablecoins', label: 'Stablecoins', note: 'Dollar tokens on Solana' },
  { href: '/rwas', label: 'RWAs', note: 'Real world assets' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [marketsOpen, setMarketsOpen] = useState(false)
  const marketsRef = useRef<HTMLDivElement>(null)

  // Close the Markets dropdown on outside click or Escape.
  useEffect(() => {
    if (!marketsOpen) return
    const onClick = (e: MouseEvent) => {
      if (!marketsRef.current?.contains(e.target as Node)) setMarketsOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMarketsOpen(false)
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [marketsOpen])

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-[var(--bg)]/95 backdrop-blur-sm" style={{ borderColor: 'rgba(var(--gold-rgb),0.2)' }}>
        <div className="flex items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-2">
            <img src="/icon.png" alt="SolanaFeed" className="h-8 w-8 object-contain" />
            <span className="text-xl font-medium" style={{ color: 'var(--gold)' }}>SolanaFeed</span>
          </a>

          <div className="hidden lg:flex items-center gap-6">
            <a href="/" className={link}>Home</a>
            <a href="/rotation" onClick={() => track('rotation_click', { placement: 'navbar' })} className="whitespace-nowrap text-sm px-3 py-1 rounded-lg font-medium border hover:opacity-80 transition-opacity" style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}>
              Sector Rotation
            </a>
            <a href="/projects" className={link}>Projects</a>

            <div
              ref={marketsRef}
              className="relative"
              onMouseEnter={() => setMarketsOpen(true)}
              onMouseLeave={() => setMarketsOpen(false)}
            >
              <button
                onClick={() => setMarketsOpen((o) => !o)}
                aria-expanded={marketsOpen}
                aria-haspopup="true"
                // Plain links get their color from the global `a` rule; match it here.
                className="text-sm transition-opacity hover:opacity-80 flex items-center gap-1"
                style={{ color: 'var(--fg)' }}
              >
                Markets
                <span className={`text-xs transition-transform ${marketsOpen ? 'rotate-180' : ''}`}>▾</span>
              </button>
              {marketsOpen && (
                // pt-3 bridges the gap so the menu stays open while the mouse moves down.
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3">
                  <div className="rounded-xl p-2 min-w-[220px] bg-[var(--bg)] shadow-lg" style={{ border: '1px solid rgba(var(--gold-rgb),0.2)' }}>
                    {markets.map((m) => (
                      <a
                        key={m.href}
                        href={m.href}
                        className="block rounded-lg px-3 py-2 hover:bg-[rgba(var(--gold-rgb),0.08)] transition-colors"
                      >
                        <div className="text-sm text-gray-200">{m.label}</div>
                        <div className="text-xs text-gray-600">{m.note}</div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a href="/discovery" onClick={() => track('discovery_click', { placement: 'navbar' })} className={`${link} whitespace-nowrap`}>Startup Discovery</a>
            <a href="/news" className={link}>News</a>
            <a href="/learn" className={link}>Learn</a>
            <a href="/about" className={link}>About</a>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a href="/swap" onClick={() => track('swap_click', { token: 'none', placement: 'navbar' })} className="hidden lg:block whitespace-nowrap text-sm px-4 py-2 rounded-lg font-medium transition-colors" style={{ backgroundColor: 'var(--gold)', color: 'var(--bg)' }}>
              Launch Jupiter Swap
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
              className="lg:hidden flex flex-col gap-1.5 p-2"
            >
              <span className={`block w-6 h-0.5 bg-gray-400 transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-0.5 bg-gray-400 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-0.5 bg-gray-400 transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t px-6 py-4 flex flex-col gap-4" style={{ borderColor: 'rgba(var(--gold-rgb),0.2)' }}>
            <a href="/" onClick={() => setMenuOpen(false)} className={mobileLink}>Home</a>
            <a href="/rotation" onClick={() => { setMenuOpen(false); track('rotation_click', { placement: 'mobile_menu' }) }} className="self-start text-sm px-3 py-1 rounded-lg font-medium border" style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}>
              Sector Rotation
            </a>
            <a href="/projects" onClick={() => setMenuOpen(false)} className={mobileLink}>Projects</a>

            <div>
              <div className="text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--gold)' }}>Markets</div>
              <div className="flex flex-col gap-3 pl-3" style={{ borderLeft: '1px solid rgba(var(--gold-rgb),0.2)' }}>
                {markets.map((m) => (
                  <a key={m.href} href={m.href} onClick={() => setMenuOpen(false)} className={mobileLink}>{m.label}</a>
                ))}
              </div>
            </div>

            <a href="/discovery" onClick={() => { setMenuOpen(false); track('discovery_click', { placement: 'mobile_menu' }) }} className={mobileLink}>Startup Discovery</a>
            <a href="/news" onClick={() => setMenuOpen(false)} className={mobileLink}>News</a>
            <a href="/learn" onClick={() => setMenuOpen(false)} className={mobileLink}>Learn</a>
            <a href="/about" onClick={() => setMenuOpen(false)} className={mobileLink}>About</a>
            <a href="/swap" onClick={() => { setMenuOpen(false); track('swap_click', { token: 'none', placement: 'mobile_menu' }) }} className="text-sm px-4 py-2 rounded-lg text-center font-medium" style={{ backgroundColor: 'var(--gold)', color: 'var(--bg)' }}>
              Launch Jupiter Swap
            </a>
          </div>
        )}
      </nav>

      {/* Spacer so content doesn't hide under the fixed navbar */}
      <div className="h-[65px]" />
    </>
  )
}
