// app/lib/github.ts
// Server only. Public code activity for a verified GitHub org.
// GITHUB_TOKEN is optional but strongly recommended: without it GitHub allows
// only 60 calls per hour per server IP. A fine-grained token with no extra
// permissions (public repos, read only) is enough. Never prefix it NEXT_PUBLIC.

const API = 'https://api.github.com'
const REVALIDATE = 6 * 60 * 60 // 6 hours
const WINDOW_DAYS = 90
const SAMPLE_REPOS = 5 // commits are counted on the 5 most recently pushed repos

type Repo = {
  name: string
  fork: boolean
  archived: boolean
  pushed_at: string
  stargazers_count: number
  language: string | null
  html_url: string
}

type Commit = { author: { login: string } | null; commit: { author: { name: string } | null } }

export type CodeActivity = {
  org: string
  url: string
  publicRepos: number
  activeRepos: number // pushed in the last 90 days
  lastPush: string | null
  stars: number
  languages: string[]
  commits: number // last 90 days, across the sampled repos
  commitsCapped: boolean // true if any sampled repo hit the 100 per page cap
  contributors: number // unique commit authors in the sample
  sampledRepos: { name: string; url: string; commits: number }[]
  windowDays: number
}

async function ghGet<T>(path: string): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'solanafeed-research',
  }
  const token = process.env.GITHUB_TOKEN
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(`${API}${path}`, { headers, next: { revalidate: REVALIDATE } })
  if (!res.ok) throw new Error(`GitHub ${res.status} ${path}`)
  return res.json() as Promise<T>
}

export async function getCodeActivity(org: string): Promise<CodeActivity> {
  const repos = await ghGet<Repo[]>(
    `/orgs/${encodeURIComponent(org)}/repos?type=public&sort=pushed&direction=desc&per_page=100`
  )

  const own = repos.filter((r) => !r.fork)
  const since = new Date(Date.now() - WINDOW_DAYS * 864e5)
  const active = own.filter((r) => !r.archived && new Date(r.pushed_at) >= since)

  const langCount = new Map<string, number>()
  for (const r of own) if (r.language) langCount.set(r.language, (langCount.get(r.language) ?? 0) + 1)
  const languages = [...langCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([l]) => l)

  const sample = active.slice(0, SAMPLE_REPOS)
  const results = await Promise.all(
    sample.map(async (r) => {
      try {
        const commits = await ghGet<Commit[]>(
          `/repos/${encodeURIComponent(org)}/${encodeURIComponent(r.name)}/commits?since=${since.toISOString()}&per_page=100`
        )
        return { repo: r, commits }
      } catch {
        // Empty repos return 409. Skip them.
        return { repo: r, commits: [] as Commit[] }
      }
    })
  )

  const authors = new Set<string>()
  let commits = 0
  let capped = false
  for (const { commits: list } of results) {
    commits += list.length
    if (list.length === 100) capped = true
    for (const c of list) {
      const who = c.author?.login ?? c.commit.author?.name
      if (who && !who.endsWith('[bot]')) authors.add(who.toLowerCase())
    }
  }

  return {
    org,
    url: `https://github.com/${org}`,
    publicRepos: own.length,
    activeRepos: active.length,
    lastPush: own[0]?.pushed_at ?? null,
    stars: own.reduce((s, r) => s + r.stargazers_count, 0),
    languages,
    commits,
    commitsCapped: capped,
    contributors: authors.size,
    sampledRepos: results.map(({ repo, commits: list }) => ({
      name: repo.name,
      url: repo.html_url,
      commits: list.length,
    })),
    windowDays: WINDOW_DAYS,
  }
}
