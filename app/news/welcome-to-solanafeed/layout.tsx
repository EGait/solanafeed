import { articleMetadata } from '../../lib/articleMetadata'

export const metadata = articleMetadata('welcome-to-solanafeed')

export default function ArticleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
