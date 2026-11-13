import { articleMetadata } from '../../lib/articleMetadata'

export const metadata = articleMetadata('formation')

export default function ArticleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
