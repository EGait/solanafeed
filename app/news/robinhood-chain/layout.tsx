import { articleMetadata } from '../../lib/articleMetadata'

export const metadata = articleMetadata('robinhood-chain')

export default function ArticleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
