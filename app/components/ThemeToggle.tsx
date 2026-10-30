'use client'

import { useSyncExternalStore } from 'react'
import { track } from '../lib/analytics'

// The theme lives on <html data-theme>. A tiny script in layout.tsx sets it before
// the page paints (saved choice, else dark), so there is no flash.
type Theme = 'light' | 'dark'

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

const getTheme = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => 'dark' as Theme)
  const next: Theme = theme === 'light' ? 'dark' : 'light'

  const toggle = () => {
    document.documentElement.dataset.theme = next
    track('theme_toggle', { theme: next })
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Private mode can block storage. The switch still works for this visit.
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className="w-9 h-9 rounded-full border flex items-center justify-center hover:brightness-125 transition"
      style={{ borderColor: 'rgba(var(--gold-rgb),0.4)', color: 'var(--gold)' }}
    >
      {theme === 'light' ? (
        // Moon: tap to go dark
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      ) : (
        // Sun: tap to go light
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      )}
    </button>
  )
}
