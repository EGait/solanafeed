import type { Metadata } from 'next'
import { pageMetadata } from '../lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  path: '/news',
  title: 'Solana News and Research',
  description: 'Solana news and SolanaFeed research: upgrades, tokenized stocks, stablecoins, and the apps building on Solana.',
})

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}