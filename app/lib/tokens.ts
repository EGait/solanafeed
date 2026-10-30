// app/lib/tokens.ts
// Server only helper for the Tokens.xyz API (Solana Foundation, read only).
// Same host and key for v1 and v2. Key lives in TOKENS_API_KEY (never NEXT_PUBLIC).
// Create one at app.tokens.xyz.

export async function tokensGet<T = unknown>(
  path: string,
  revalidate = 600,
  version: 'v1' | 'v2' = 'v1'
): Promise<T> {
  const key = process.env.TOKENS_API_KEY
  if (!key) throw new Error('TOKENS_API_KEY is not set')

  const res = await fetch(`https://api.tokens.xyz/${version}${path}`, {
    headers: { 'x-api-key': key },
    next: { revalidate },
  })

  if (!res.ok) throw new Error(`Tokens API ${res.status} ${path}`)
  return res.json() as Promise<T>
}
