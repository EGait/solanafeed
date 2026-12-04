import type { Metadata } from 'next'

const metaTitle = 'Solana Startup Discovery'
const metaDescription = 'Research Solana projects by founders, shipped products, and public code activity.'

export const metadata: Metadata = {
  title: 'Startup Discovery | SolanaFeed',
  description: metaDescription,
  alternates: { canonical: '/discovery' },
  // Set here so shares don't fall back to the homepage title and URL from app/layout.tsx.
  openGraph: {
    type: 'website',
    url: '/discovery',
    siteName: 'SolanaFeed',
    title: metaTitle,
    description: metaDescription,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'SolanaFeed' }],
  },
  twitter: { card: 'summary_large_image', site: '@SolanaFeedHQ', creator: '@SolanaFeedHQ', title: metaTitle, description: metaDescription, images: ['/og-image.png'] },
}

export default function DiscoveryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
