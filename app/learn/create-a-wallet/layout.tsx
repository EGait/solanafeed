import type { Metadata } from 'next'
import { pageMetadata } from '../../lib/pageMetadata'
import { guides } from '../../data/guides'

const guide = guides.find((g) => g.link === '/learn/create-a-wallet')
if (!guide) throw new Error('No guides entry for /learn/create-a-wallet')

export const metadata: Metadata = pageMetadata({ path: guide.link, title: guide.title, description: guide.summary })

export default function GuideLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
