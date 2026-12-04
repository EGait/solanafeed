import type { Metadata } from 'next'
import { pageMetadata } from '../../lib/pageMetadata'
import { projects } from '../../data/projects'

// The page is a client component, so its share tags live here.
// Without this, every project page would inherit /projects' canonical URL.
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = projects.find((x) => x.slug === slug)
  if (!p) return { title: 'Project not found | SolanaFeed', robots: { index: false } }
  return pageMetadata({ path: `/projects/${p.slug}`, title: `${p.name} on Solana`, description: p.description })
}

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
