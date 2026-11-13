import type { Metadata } from 'next'
import { ownArticles } from '../data/ownArticles'

const SITE = 'https://solanafeed.com'

// Link preview tags (X, Telegram, Discord, Google) for one of our own articles.
// Article pages are client components, so each app/news/<slug>/layout.tsx calls this.
export function articleMetadata(slug: string): Metadata {
  const link = `/news/${slug}`
  const a = ownArticles.find((x) => x.link === link)
  if (!a) throw new Error(`articleMetadata: no ownArticles entry for ${link}`)

  const url = `${SITE}${link}`
  const image = `${SITE}${a.image}`

  return {
    title: `${a.title} | SolanaFeed`,
    description: a.summary,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: a.title,
      description: a.summary,
      siteName: 'SolanaFeed',
      publishedTime: a.date,
      images: [{ url: image, width: 1200, height: 630, alt: a.title }],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@SolanaFeedHQ',
      creator: '@SolanaFeedHQ',
      title: a.title,
      description: a.summary,
      images: [image],
    },
  }
}
