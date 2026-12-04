import type { Metadata } from 'next'
import { pageMetadata } from '../lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  path: '/learn',
  title: 'Solana 101: Beginner Guides',
  description: 'Plain-English guides on Solana wallets, security, and getting around the ecosystem safely.',
})

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
