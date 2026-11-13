import { articleMetadata } from '../../lib/articleMetadata'

export const metadata = articleMetadata('scout-finance')

export default function ArticleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
