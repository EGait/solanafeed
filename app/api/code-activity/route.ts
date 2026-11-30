// app/api/code-activity/route.ts
// GET /api/code-activity?slug=<project slug>
// Only looks up orgs listed in app/data/research.ts, so callers cannot make us
// query arbitrary GitHub accounts.
import { NextResponse } from 'next/server'
import { research } from '../../data/research'
import { getCodeActivity } from '../../lib/github'

export const runtime = 'nodejs'

export async function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get('slug') ?? ''
  const org = Object.prototype.hasOwnProperty.call(research, slug) ? research[slug].github?.org : undefined

  if (!org) {
    return NextResponse.json({ status: 'none' }, { status: 404 })
  }

  try {
    const data = await getCodeActivity(org)
    return NextResponse.json(
      { status: 'ok', data },
      { headers: { 'Cache-Control': 'public, s-maxage=21600, stale-while-revalidate=86400' } }
    )
  } catch (err) {
    console.error('code-activity', slug, err instanceof Error ? err.message : err)
    return NextResponse.json({ status: 'unavailable' }, { status: 502 })
  }
}
