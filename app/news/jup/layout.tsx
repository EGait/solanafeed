import { articleMetadata } from '../../lib/articleMetadata'

export const metadata = articleMetadata('jup')

export default function ArticleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
