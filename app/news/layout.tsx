import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Solana News and Research — SolanaFeed',
  description: 'Solana news and SolanaFeed research: upgrades, tokenized stocks, stablecoins, and the apps building on Solana.',
}

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}