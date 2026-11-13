import { articleMetadata } from '../../lib/articleMetadata'

export const metadata = articleMetadata('met')

export default function ArticleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
