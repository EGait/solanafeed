import type { Metadata } from 'next'
import { pageMetadata } from '../lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  path: '/rwas',
  title: 'Real-World Assets on Solana',
  description: 'Tokenized stocks, Treasuries and funds on Solana: who issues them, who can access them, and live data from the Solana Foundation registry.',
})

export default function RwasLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
