import { articleMetadata } from '../../lib/articleMetadata'

export const metadata = articleMetadata('post-quantum')

export default function ArticleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
