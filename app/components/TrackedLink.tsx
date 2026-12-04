'use client'

// A plain <a> that sends one GA4 event on click. Lets server components
// (like RotationHome) track their links without becoming client components.

import type { AnchorHTMLAttributes } from 'react'
import { track } from '../lib/analytics'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: string
  params?: Record<string, string | number | boolean | undefined>
}

export default function TrackedLink({ event, params, onClick, ...rest }: Props) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        track(event, params)
        onClick?.(e)
      }}
    />
  )
}
