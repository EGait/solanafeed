import type { Metadata } from 'next'
import { pageMetadata } from '../lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  path: '/lsts',
  title: 'Solana Liquid Staking Tokens',
  description: 'Compare liquid staking tokens on Solana: JitoSOL, mSOL, JupSOL and more.',
})

export default function LSTsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}