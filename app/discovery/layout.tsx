import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Startup Discovery | SolanaFeed',
  description: 'Research Solana projects by founders, shipped products, and public code activity.',
}

export default function DiscoveryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
