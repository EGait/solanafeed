import { articleMetadata } from '../../lib/articleMetadata'

export const metadata = articleMetadata('binance-hack')

export default function ArticleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
