import { articleMetadata } from '../../lib/articleMetadata'

export const metadata = articleMetadata('solana-supply-proposals')

export default function ArticleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
