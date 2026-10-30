// app/lib/analytics.ts
// GA4 custom events. gtag itself is loaded in app/layout.tsx.
// Never send wallet addresses, chat text, or anything personal. Token symbols are fine.

type Params = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function track(event: string, params: Params = {}) {
  try {
    window.gtag?.('event', event, params)
  } catch {
    // Analytics must never break the page.
  }
}
