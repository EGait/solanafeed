'use client'

// "Share on X" for the rotation page. Opens X's post composer with this week's
// headline and the page link. X shows the page's share image as the preview.

import { track } from '../lib/analytics'

export default function ShareRotation({ text, path = '/rotation' }: { text: string; path?: string }) {
  const url = `https://www.solanafeed.com${path}`
  const href = `https://x.com/intent/post?text=${encodeURIComponent(`${text}\n\nSolana sector rotation map:`)}&url=${encodeURIComponent(url)}`
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('share_click', { placement: 'rotation', network: 'x' })}
      className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-xs px-3 py-1.5 rounded-lg border hover:opacity-80 transition-opacity"
      style={{ borderColor: 'rgba(var(--gold-rgb),0.4)', color: 'var(--gold)' }}
    >
      <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M18.9 2H22l-7.6 8.7L23 22h-6.8l-5.3-6.9L4.8 22H1.7l8.1-9.3L1 2h6.9l4.8 6.4L18.9 2Zm-1.2 18h1.7L6.4 3.9H4.6L17.7 20Z" />
      </svg>
      Share on X
    </a>
  )
}
