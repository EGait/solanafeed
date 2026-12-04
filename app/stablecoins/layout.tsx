import type { Metadata } from 'next'
import { pageMetadata } from '../lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  path: '/stablecoins',
  title: 'Solana Stablecoins',
  description: 'Compare stablecoins on Solana, including USDC, USDT, PYUSD, hyUSD and more.',
})

export default function StablecoinsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}