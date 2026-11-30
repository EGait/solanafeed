'use client'

import { useState } from 'react'
import ThemeToggle from './ThemeToggle'
import { track } from '../lib/analytics'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-[var(--bg)]/95 backdrop-blur-sm" style={{ borderColor: 'rgba(var(--gold-rgb),0.2)' }}>
        <div className="flex items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-2">
            <img src="/icon.png" alt="SolanaFeed" className="h-8 w-8 object-contain" />
            <span className="text-xl font-medium" style={{ color: 'var(--gold)' }}>SolanaFeed</span>
          </a>

          <div className="hidden lg:flex gap-6">
            <a href="/" className="text-sm text-gray-500 hover:text-yellow-400 transition-colors">Home</a>
            <a href="/projects" className="text-sm text-gray-500 hover:text-yellow-400 transition-colors">Projects</a>
            <a href="/discovery" className="text-sm text-gray-500 hover:text-yellow-400 transition-colors whitespace-nowrap">Discovery</a>
            <a href="/lsts" className="text-sm text-gray-500 hover:text-yellow-400 transition-colors">LSTs</a>
            <a href="/stablecoins" className="text-sm text-gray-500 hover:text-yellow-400 transition-colors">Stablecoins</a>
            <a href="/rwas" className="text-sm text-gray-500 hover:text-yellow-400 transition-colors">RWAs</a>
            <a href="/news" className="text-sm text-gray-500 hover:text-yellow-400 transition-colors">News</a>
            <a href="/swap" className="text-sm text-gray-500 hover:text-yellow-400 transition-colors">Swap</a>
            <a href="/learn" className="text-sm text-gray-500 hover:text-yellow-400 transition-colors">Learn</a>
            <a href="/about" className="text-sm text-gray-500 hover:text-yellow-400 transition-colors">About</a>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a href="/swap" onClick={() => track('swap_click', { token: 'none', placement: 'navbar' })} className="hidden lg:block whitespace-nowrap text-sm px-4 py-2 rounded-lg font-medium transition-colors" style={{ backgroundColor: 'var(--gold)', color: 'var(--bg)' }}>
              Launch Jupiter Swap
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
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
            <a href="/" onClick={() => setMenuOpen(false)} className="text-sm text-gray-400 hover:text-yellow-400 transition-colors">Home</a>
            <a href="/projects" onClick={() => setMenuOpen(false)} className="text-sm text-gray-400 hover:text-yellow-400 transition-colors">Projects</a>
            <a href="/discovery" onClick={() => setMenuOpen(false)} className="text-sm text-gray-400 hover:text-yellow-400 transition-colors">Startup Discovery</a>
            <a href="/lsts" onClick={() => setMenuOpen(false)} className="text-sm text-gray-400 hover:text-yellow-400 transition-colors">LSTs</a>
            <a href="/stablecoins" onClick={() => setMenuOpen(false)} className="text-sm text-gray-400 hover:text-yellow-400 transition-colors">Stablecoins</a>
            <a href="/rwas" onClick={() => setMenuOpen(false)} className="text-sm text-gray-400 hover:text-yellow-400 transition-colors">RWAs</a>
            <a href="/news" onClick={() => setMenuOpen(false)} className="text-sm text-gray-400 hover:text-yellow-400 transition-colors">News</a>
            <a href="/swap" onClick={() => setMenuOpen(false)} className="text-sm text-gray-400 hover:text-yellow-400 transition-colors">Swap</a>
            <a href="/learn" onClick={() => setMenuOpen(false)} className="text-sm text-gray-400 hover:text-yellow-400 transition-colors">Learn</a>
            <a href="/about" onClick={() => setMenuOpen(false)} className="text-sm text-gray-400 hover:text-yellow-400 transition-colors">About</a>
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