import { articleMetadata } from '../../lib/articleMetadata'

export const metadata = articleMetadata('crcl')

export default function ArticleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
