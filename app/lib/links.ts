// app/lib/links.ts
// Chat answers are AI text, so a crafted question or a news snippet could make the
// bot print a phishing link. Only these hosts (and their subdomains) become clickable.
// Anything else is shown as plain text.

const TRUSTED_HOSTS = [
  'solanafeed.com',
  'solana.com',
  'jup.ag',
  'solscan.io',
  'cointelegraph.com',
  'solanamobile.com',
]

// Returns the href if it is safe to render as a link, otherwise null.
export function safeChatHref(href: string): string | null {
  // Internal paths like /lsts. "//host" would be another site, so reject it.
  if (href.startsWith('/') && !href.startsWith('//')) return href

  try {
    const url = new URL(href)
    if (url.protocol !== 'https:') return null
    const host = url.hostname.toLowerCase()
    return TRUSTED_HOSTS.some((h) => host === h || host.endsWith(`.${h}`)) ? href : null
  } catch {
    return null
  }
}
