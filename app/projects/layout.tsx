import type { Metadata } from 'next'
import { pageMetadata } from '../lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  path: '/projects',
  title: 'Top Solana Projects',
  description: 'Discover projects building on Solana: DeFi, NFTs, staking, and more.',
})

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}