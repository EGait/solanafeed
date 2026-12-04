import type { Metadata } from 'next'

// Link preview tags (X, Telegram, Discord, LinkedIn, Google) for one page.
// Every page needs its own: Next.js replaces a nested openGraph/twitter block
// whole, so a page without one shows the homepage's title in share cards.
// Paths are relative; metadataBase in app/layout.tsx makes them absolute (www).
// Articles use articleMetadata instead.

const DEFAULT_IMAGE = '/og-image.png'

type Options = {
  path: string // e.g. '/rwas'
  title: string // share title, without the "| SolanaFeed" suffix
  description: string
  image?: string
}

export function pageMetadata({ path, title, description, image = DEFAULT_IMAGE }: Options): Metadata {
  return {
    title: `${title} | SolanaFeed`,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      siteName: 'SolanaFeed',
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@SolanaFeedHQ',
      creator: '@SolanaFeedHQ',
      title,
      description,
      images: [image],
    },
  }
}
