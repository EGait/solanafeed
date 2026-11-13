import { articleMetadata } from '../../lib/articleMetadata'

export const metadata = articleMetadata('solana-vs-other-chains')

export default function ArticleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
