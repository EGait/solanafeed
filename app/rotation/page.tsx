// Solana Sector Rotation Map (Long Tail hackathon, Dec 2026).
// Weekly share of market cap for 7 Solana sectors over 13 weeks.
// Data: CoinGecko API (market caps), tokens.xyz (Solana share of tokenized stocks).
// Not linked from the navbar until it is finished.

import type { Metadata } from 'next'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import RotationChart from '../components/RotationChart'
import QuadrantMap from '../components/QuadrantMap'
import { quadrantOf } from '../lib/rotation-math'
import { getSectorVolume } from '../lib/rotation-volume'
import { volumeSentence, weeklyNote } from '../lib/rotation-note'
import TimeAgo from '../components/TimeAgo'
import ShareRotation from '../components/ShareRotation'
import EmbedCode from '../components/EmbedCode'
import RwaHeatmap from '../components/RwaHeatmap'
import WalletSectors from '../components/WalletSectors'
import { CoinGeckoCredit, GeckoTerminalCredit } from '../components/Attribution'
import { getRotation, headline, sectors } from '../lib/rotation'

// Rebuild every 15 minutes for live DEX volume. Coin histories stay cached 24h.
export const revalidate = 900

const metaTitle = 'Solana Sector Rotation Map'
const metaDescription =
  'Which Solana sectors are gaining or losing share of market cap, week by week. Meme, DeFi, liquid staking, AI, DePIN, RWA and gaming, with live DEX volume.'

export const metadata: Metadata = {
  title: `${metaTitle} | SolanaFeed`,
  description: metaDescription,
  keywords: ['Solana sector rotation', 'Solana sectors', 'Solana market cap', 'Solana meme coins', 'Solana DeFi', 'Solana RWA', 'tokenized stocks'],
  alternates: { canonical: '/rotation' },
  // Set here so shares don't fall back to the homepage title and URL from app/layout.tsx.
  // The share image comes from ./opengraph-image.tsx.
  openGraph: { type: 'website', url: '/rotation', siteName: 'SolanaFeed', title: metaTitle, description: metaDescription },
  twitter: { card: 'summary_large_image', site: '@SolanaFeedHQ', creator: '@SolanaFeedHQ', title: metaTitle, description: metaDescription },
}

const card = { border: '1px solid rgba(var(--gold-rgb),0.2)', backgroundColor: 'rgba(var(--gold-rgb),0.04)' }
const color = (id: string) => `var(--series-${sectors.findIndex((s) => s.id === id) + 1})`
const fmtB = (n: number) => (n >= 1e9 ? `$${(n / 1e9).toFixed(2)}B` : n >= 1e7 ? `$${(n / 1e6).toFixed(0)}M` : `$${(n / 1e6).toFixed(1)}M`)
const fmtDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })

function Change({ v }: { v: number }) {
  if (Math.abs(v) < 0.05) return <span className="text-gray-500">0.0</span>
  return (
    <span style={{ color: v > 0 ? 'var(--up)' : 'var(--down)' }} className="tabular-nums">
      {v > 0 ? '▲' : '▼'} {Math.abs(v).toFixed(1)}
    </span>
  )
}

export default async function RotationPage() {
  const [res, vol] = await Promise.all([getRotation(), getSectorVolume()])
  const volOf = (id: string) => vol?.sectors.find((s) => s.id === id)?.volume24h
  const maxVol = vol ? Math.max(...vol.sectors.map((s) => s.volume24h), 1) : 1
  const r = 'error' in res ? null : res
  const rows = r ? [...r.rows].sort((a, b) => b.shareNow - a.shareNow) : []
  const lastWeek = r?.weeks[r.weeks.length - 1]
  const latestQ = r?.quadrant[r.quadrant.length - 1]
  // Auto-written notes: this week first, then every earlier week we have data for.
  const notes = r
    ? r.weeks
        .map((_, i) => weeklyNote(r.weeks, r.quadrant, sectors, i))
        .filter((n): n is NonNullable<typeof n> => n !== null)
        .reverse()
    : []
  const volLine =
    r && vol ? volumeSentence(vol.sectors, Object.fromEntries(r.rows.map((x) => [x.id, x.shareNow])), sectors) : null
  const sectorRefs = sectors.map((s) => ({ id: s.id, name: s.name }))

  return (
    <main className="bg-[var(--bg)] min-h-screen text-gray-100">
      <Navbar />

      <div className="px-6 md:px-8 py-12 border-b text-center" style={{ borderColor: 'rgba(var(--gold-rgb),0.2)' }}>
        <div
          className="inline-block text-xs px-3 py-1 rounded-full mb-4 border"
          style={{ backgroundColor: 'rgba(var(--gold-rgb),0.1)', borderColor: 'rgba(var(--gold-rgb),0.3)', color: 'var(--gold)' }}
        >
          New
        </div>
        <h1 className="text-3xl md:text-4xl font-medium mb-3">
          Sector <span style={{ color: 'var(--gold)' }}>Rotation</span>
        </h1>
        <p className="text-gray-500 text-sm max-w-md mx-auto">
          Where money is moving on Solana. Seven sectors and their share of market cap, week by week.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-8 py-10">
        {!r || !lastWeek ? (
          <div className="rounded-xl p-6 text-center text-sm text-gray-500" style={card}>
            Sector data is not available right now. Please check back soon.
            {'error' in res && <div className="mt-2 text-xs text-gray-600">Reason: {res.error}</div>}
          </div>
        ) : (
          <>
            <p className="text-xl md:text-2xl font-medium mb-1">{headline(r)}</p>
            <div className="flex items-center justify-between gap-3 flex-wrap mb-8">
              <p className="text-xs text-gray-600">
                Week ending {fmtDate(lastWeek.end)}. 7-sector total {fmtB(lastWeek.total)}.
              </p>
              <div className="flex items-start gap-2">
                <ShareRotation text={headline(r)} />
                <EmbedCode />
              </div>
            </div>

            {notes[0] && (
              <section className="rounded-xl p-4 md:p-6 mb-8" style={card}>
                <h2 className="text-xs font-medium uppercase tracking-widest mb-2" style={{ color: 'var(--gold)' }}>
                  This week&apos;s note
                </h2>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {notes[0].sentences.join(' ')}
                  {volLine ? ` ${volLine}` : ''}
                </p>
                <p className="text-xs text-gray-600 mt-3">
                  Written automatically from the data every week, so every number is exact. <CoinGeckoCredit />.
                </p>
              </section>
            )}

            {vol && (
              <section
                id="wallet"
                className="rounded-xl p-4 md:p-6 mb-8 scroll-mt-24"
                style={{ border: '1px solid var(--gold)', backgroundColor: 'rgba(var(--gold-rgb),0.06)' }}
              >
                <h2 className="text-lg font-medium mb-1">
                  Your wallet <span style={{ color: 'var(--gold)' }}>vs the market</span>
                </h2>
                <p className="text-xs text-gray-500 mb-4">
                  Connect a Solana wallet, or paste any address, to see how your tokens split across the 7 sectors next to
                  the market&apos;s split.
                </p>
                <WalletSectors
                  coins={sectors.flatMap((s) => s.coins.filter((c) => c.mint).map((c) => ({ mint: c.mint as string, symbol: c.symbol, sector: s.id })))}
                  prices={vol.prices}
                  sectors={sectorRefs}
                  marketShare={Object.fromEntries(r.rows.map((x) => [x.id, x.shareNow]))}
                />
                <p className="text-xs text-gray-600 mt-2">
                  Prices: <GeckoTerminalCredit />, Solana onchain.
                </p>
              </section>
            )}

            <section className="rounded-xl p-4 md:p-6 mb-8" style={card}>
              <h2 className="text-sm text-gray-400 mb-3">Share of market cap, last 13 weeks</h2>
              <RotationChart weeks={r.weeks} sectors={sectorRefs} />
              <CoinGeckoCredit className="block text-xs text-gray-600 mt-3" />
            </section>

            {r.quadrant.length > 0 && (
              <section className="rounded-xl p-4 md:p-6 mb-8" style={card}>
                <h2 className="text-sm text-gray-400 mb-1">Rotation map: trend and momentum</h2>
                <p className="text-xs text-gray-500 mb-4">Right means the sector is gaining share against the 7-sector total over 4 weeks. Up means that gain is speeding up this week. Sectors tend to move clockwise: Improving, Leading, Weakening, Lagging. Press play to replay the last {r.quadrant.length} days.</p>
                <QuadrantMap days={r.quadrant} sectors={sectorRefs} />
                <CoinGeckoCredit className="block text-xs text-gray-600 mt-3" />
              </section>
            )}

            <section className="rounded-xl overflow-hidden mb-8" style={card}>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-gray-500" style={{ borderBottom: '1px solid rgba(var(--gold-rgb),0.2)' }}>
                    <th className="px-4 py-3 font-normal">Sector</th>
                    <th className="px-3 py-3 font-normal text-right">Share</th>
                    <th className="px-3 py-3 font-normal text-right">1 week</th>
                    <th className="px-3 py-3 font-normal text-right">4 weeks</th>
                    <th className="px-3 py-3 font-normal hidden md:table-cell">Quadrant</th>
                    <th className="px-3 py-3 font-normal text-right hidden sm:table-cell">24h DEX vol</th>
                    <th className="px-4 py-3 font-normal text-right hidden sm:table-cell">Market cap</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.id} style={{ borderBottom: '1px solid rgba(var(--gold-rgb),0.08)' }}>
                      <td className="px-4 py-3">
                        <span className="flex items-center gap-2 text-gray-200">
                          <span className="inline-block w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: color(row.id) }} />
                          {row.name}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-right tabular-nums text-gray-200">{(row.shareNow * 100).toFixed(1)}%</td>
                      <td className="px-3 py-3 text-right"><Change v={row.change1w} /></td>
                      <td className="px-3 py-3 text-right"><Change v={row.change4w} /></td>
                      <td className="px-3 py-3 text-gray-400 hidden md:table-cell">
                        {latestQ?.points[row.id] ? quadrantOf(latestQ.points[row.id]) : ''}
                      </td>
                      <td className="px-3 py-3 text-right tabular-nums text-gray-400 hidden sm:table-cell">
                        {volOf(row.id) != null ? fmtB(volOf(row.id)!) : ''}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums text-gray-400 hidden sm:table-cell">{fmtB(row.mcapNow)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="px-4 py-3 text-xs text-gray-600">
                Changes are in share points. ▲ 1.2 means the sector&apos;s share rose by 1.2 percentage points.{' '}
                <CoinGeckoCredit />. DEX volume: <GeckoTerminalCredit />.
              </p>
            </section>

            {vol && (
              <section className="rounded-xl p-4 md:p-6 mb-8" style={card}>
                <div className="flex items-baseline justify-between gap-3 flex-wrap mb-1">
                  <h2 className="text-sm text-gray-400">Live Solana DEX volume by sector, 24h</h2>
                  <span className="text-xs text-gray-600">
                    <TimeAgo iso={vol.fetchedAt} />
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-4">
                  Trading volume on Solana DEXs for the same coins as the chart above. Compare it with market share:
                  a sector trading far above its size is getting attention.
                </p>
                <div className="space-y-2.5">
                  {[...vol.sectors]
                    .sort((a, b) => b.volume24h - a.volume24h)
                    .map((s) => {
                      const share = rows.find((x) => x.id === s.id)?.shareNow ?? 0
                      return (
                        <div key={s.id} className="grid grid-cols-[7.5rem_1fr_4.5rem] sm:grid-cols-[11rem_1fr_5rem] items-center gap-3 text-xs">
                          <span className="text-gray-300 truncate">{s.name}</span>
                          <div className="h-3 rounded-sm" style={{ backgroundColor: 'rgba(var(--ink-rgb),0.05)' }}>
                            <div
                              className="h-3 rounded-sm"
                              style={{ width: `${Math.max(0.5, (s.volume24h / maxVol) * 100)}%`, backgroundColor: color(s.id) }}
                              title={`${s.name}: ${fmtB(s.volume24h)} 24h volume, ${(share * 100).toFixed(1)}% of market cap`}
                            />
                          </div>
                          <span className="text-right tabular-nums text-gray-200">{fmtB(s.volume24h)}</span>
                        </div>
                      )
                    })}
                </div>
                <p className="text-xs text-gray-600 mt-4">
                  <GeckoTerminalCredit />, via the CoinGecko API. Refreshes every 15 minutes.
                </p>
              </section>
            )}
          </>
        )}

        {notes.length > 1 && (
          <section className="rounded-xl p-4 md:p-6 mb-8" style={card}>
            <h2 className="text-sm text-gray-400 mb-3">Past weekly notes</h2>
            <div className="space-y-2">
              {notes.slice(1).map((n) => (
                <details key={n.end} className="group">
                  <summary className="cursor-pointer text-sm text-gray-300 list-none flex items-center gap-2">
                    <span className="text-xs transition-transform group-open:rotate-90" style={{ color: 'var(--gold)' }}>
                      ▸
                    </span>
                    Week ending {fmtDate(n.end)}
                  </summary>
                  <p className="text-sm text-gray-400 leading-relaxed mt-2 pl-5">{n.sentences.join(' ')}</p>
                </details>
              ))}
            </div>
            <CoinGeckoCredit className="block text-xs text-gray-600 mt-4" />
          </section>
        )}

        <RwaHeatmap />

        <section className="rounded-xl p-5 text-xs text-gray-500 leading-relaxed space-y-2" style={card}>
          <h2 className="text-sm text-gray-400">How this works</h2>
          <p>
            Each sector is today&apos;s top 15 coins by market cap. A coin must be in CoinGecko&apos;s Solana Ecosystem
            category and in the sector&apos;s own category. A coin in two sectors counts once, in the first that applies.
          </p>
          <p>
            Only coins whose home chain is Solana count. Coins that mainly live on other chains, like LINK, are left out.
            Tokenized stocks such as xStocks live on many chains, so we count only the part on Solana. That Solana share
            comes from tokens.xyz and is applied to the full 13 weeks.
          </p>
          <p>
            SOL and stablecoins are left out. They are so large they would hide the movement between sectors.
          </p>
          <p>
            Each week is the average of 7 daily market caps. Share is a sector&apos;s market cap divided by the total of
            all 7. The list uses today&apos;s top 15 coins, so coins that died earlier in the window are not counted, and
            new coins count as zero before they launched.
          </p>
          <p>
            The rotation map smooths each sector&apos;s daily market cap over 7 days. Trend is the % change in the
            sector&apos;s share over 28 days. Momentum is how much that trend changed over the last 7 days.
          </p>
          <p>Not financial advice.</p>
        </section>

        <p className="text-xs text-gray-600 mt-8 text-center">
          <CoinGeckoCredit />. Solana supply of tokenized stocks by{' '}
          <a href="https://tokens.xyz" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--gold)' }}>
            tokens.xyz
          </a>
          .
        </p>
      </div>

      <Footer />
    </main>
  )
}
