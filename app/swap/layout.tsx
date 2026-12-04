import type { Metadata } from 'next'
import { pageMetadata } from '../lib/pageMetadata'
import WalletProviderWrapper from '../components/WalletProviderWrapper'

export const metadata: Metadata = pageMetadata({
  path: '/swap',
  title: 'Swap Solana Tokens',
  description: 'Swap Solana tokens with Jupiter routing.',
})

export default function SwapLayout({ children }: { children: React.ReactNode }) {
  return <WalletProviderWrapper>{children}</WalletProviderWrapper>
}