import { articleMetadata } from '../../lib/articleMetadata'

export const metadata = articleMetadata('google-mpc')

export default function ArticleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
