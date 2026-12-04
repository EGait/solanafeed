import { MetadataRoute } from 'next'
import { ownArticles } from './data/ownArticles'
import { guides } from './data/guides'
import { projects } from './data/projects'

const BASE = 'https://solanafeed.com'

type Page = {
  path: string
  changeFrequency: 'daily' | 'weekly' | 'monthly'
  priority: number
}

const staticPages: Page[] = [
  { path: '', changeFrequency: 'daily', priority: 1 },
  { path: '/rotation', changeFrequency: 'daily', priority: 0.9 },
  { path: '/discovery', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/projects', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/news', changeFrequency: 'daily', priority: 0.9 },
  { path: '/rwas', changeFrequency: 'daily', priority: 0.8 },
  { path: '/lsts', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/stablecoins', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/swap', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/learn', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.5 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const pages = staticPages.map((p) => ({
    url: `${BASE}${p.path}`,
    lastModified: now,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }))

  // Only our own on-site articles and guides (links starting with "/").
  const articles = ownArticles
    .filter((a) => a.link.startsWith('/'))
    .map((a) => ({
      url: `${BASE}${a.link}`,
      lastModified: new Date(a.date),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))

  const learn = guides
    .filter((g) => g.link.startsWith('/'))
    .map((g) => ({
      url: `${BASE}${g.link}`,
      lastModified: new Date(g.date),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }))

  const projectPages = projects.map((p) => ({
    url: `${BASE}/projects/${p.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }))

  return [...pages, ...articles, ...learn, ...projectPages]
}
