import type { Metadata } from 'next'
import { pageMetadata } from '../lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  path: '/about',
  title: 'About SolanaFeed',
  description: 'SolanaFeed is a hub for Solana news, research, projects and token swaps.',
})

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}