// Server only. Live 24h Solana DEX volume per sector, for the same coins the
// rotation chart uses. GeckoTerminal onchain data via the CoinGecko API
// (Analyst plan): /onchain/networks/solana/tokens/multi/{mints}, 30 per call.
// Cached 15 minutes, so page views never call the API directly.

import { sectors } from './rotation'

const BASE = 'https://pro-api.coingecko.com/api/v3'
const PER_CALL = 30

type TokenAttrs = { address: string; price_usd?: string | null; volume_usd?: { h24?: string | null } }

export type SectorVolume = { id: string; name: string; volume24h: number }
// prices: live Solana onchain USD price per mint (GeckoTerminal), used by the wallet view.
export type VolumeResult = { sectors: SectorVolume[]; prices: Record<string, number>; fetchedAt: string; coverage: number }

export async function getSectorVolume(): Promise<VolumeResult | null> {
  const key = process.env.COINGECKO_API_KEY
  if (!key) return null

  const coins = sectors.flatMap((s) => s.coins.filter((c) => c.mint).map((c) => ({ mint: c.mint as string, sector: s.id })))
  const bySector: Record<string, number> = {}
  const prices: Record<string, number> = {}
  let found = 0

  try {
    for (let i = 0; i < coins.length; i += PER_CALL) {
      const batch = coins.slice(i, i + PER_CALL)
      const res = await fetch(`${BASE}/onchain/networks/solana/tokens/multi/${batch.map((c) => c.mint).join(',')}`, {
        headers: { 'x-cg-pro-api-key': key },
        next: { revalidate: 900 },
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const { data = [] } = (await res.json()) as { data?: { attributes: TokenAttrs }[] }
      for (const { attributes: a } of data) {
        const c = batch.find((b) => b.mint === a.address)
        if (!c) continue
        found++
        const price = Number(a.price_usd)
        if (price > 0) prices[c.mint] = price
        bySector[c.sector] = (bySector[c.sector] ?? 0) + (Number(a.volume_usd?.h24) || 0)
      }
    }
  } catch (e) {
    console.error('[rotation-volume]', e instanceof Error ? e.message : e)
    return null
  }

  return {
    sectors: sectors.map((s) => ({ id: s.id, name: s.name, volume24h: bySector[s.id] ?? 0 })),
    prices,
    fetchedAt: new Date().toISOString(),
    coverage: found / coins.length,
  }
}
