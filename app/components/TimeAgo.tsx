'use client'

// "Updated 4 min ago", refreshed every 30 seconds in the browser.

import { useEffect, useState } from 'react'

export default function TimeAgo({ iso, prefix = 'Updated' }: { iso: string; prefix?: string }) {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    // First tick after mount (not during render) so server and client HTML match.
    const first = setTimeout(() => setNow(Date.now()), 0)
    const id = setInterval(() => setNow(Date.now()), 30_000)
    return () => {
      clearTimeout(first)
      clearInterval(id)
    }
  }, [])
  if (now === null) return null
  const min = Math.max(0, Math.round((now - new Date(iso).getTime()) / 60_000))
  const text = min < 1 ? 'just now' : min < 60 ? `${min} min ago` : `${Math.round(min / 60)} h ago`
  return (
    <span>
      {prefix} {text}
    </span>
  )
}
