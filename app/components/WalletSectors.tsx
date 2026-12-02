'use client'

// "Your wallet vs the market": connect a Solana wallet (or paste any public
// address, read-only) and see your holdings split across the 7 rotation sectors,
// next to the market's split.
//
// Privacy: balances are read in the browser from the site's Solana RPC. The
// address is never sent to our server or to analytics.
// Prices: live Solana onchain USD prices from GeckoTerminal via the CoinGecko API
// (passed in from the server, cached 15 min).

import { useCallback, useEffect, useState } from 'react'
import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { PublicKey } from '@solana/web3.js'
import { track } from '../lib/analytics'

// SPL Token and Token-2022 program ids. Read from chain on 2026-12-02 as the
// owner of the JUP mint and the NVDAx mint, both confirmed executable programs.
const TOKEN_PROGRAMS = ['TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA', 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb']

export type WalletCoin = { mint: string; symbol: string; sector: string }
type SectorRef = { id: string; name: string }
type Holding = WalletCoin & { amount: number; value: number }

const usd = (n: number) =>
  n >= 1e6 ? `$${(n / 1e6).toFixed(2)}M` : n >= 1e3 ? `$${(n / 1e3).toFixed(1)}K` : `$${n.toFixed(n < 10 ? 2 : 0)}`
const pct = (x: number) => `${(x * 100).toFixed(1)}%`
const short = (name: string) => name.replace(' and tokenized stocks', '').replace(' and agents', '')

export default function WalletSectors({
  coins,
  prices,
  sectors,
  marketShare,
}: {
  coins: WalletCoin[]
  prices: Record<string, number>
  sectors: SectorRef[]
  marketShare: Record<string, number>
}) {
  const { connection } = useConnection()
  const { publicKey } = useWallet()
  const [pasted, setPasted] = useState('')
  const [source, setSource] = useState<'wallet' | 'paste' | null>(null)
  const [holdings, setHoldings] = useState<Holding[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(
    async (owner: PublicKey, from: 'wallet' | 'paste') => {
      setLoading(true)
      setError(null)
      setSource(from)
      try {
        const byMint = new Map(coins.map((c) => [c.mint, c]))
        const amounts = new Map<string, number>()
        for (const programId of TOKEN_PROGRAMS) {
          const res = await connection.getParsedTokenAccountsByOwner(owner, { programId: new PublicKey(programId) })
          for (const { account } of res.value) {
            const info = account.data.parsed?.info
            const mint: string | undefined = info?.mint
            const amount = Number(info?.tokenAmount?.uiAmount ?? 0)
            if (mint && amount > 0 && byMint.has(mint)) amounts.set(mint, (amounts.get(mint) ?? 0) + amount)
          }
        }
        const list: Holding[] = [...amounts].map(([mint, amount]) => {
          const c = byMint.get(mint)!
          return { ...c, amount, value: amount * (prices[mint] ?? 0) }
        })
        setHoldings(list.filter((h) => h.value >= 0.01).sort((a, b) => b.value - a.value))
        // No address in analytics, only how many sectors were found.
        track('wallet_sectors', { source: from, sectors_held: new Set(list.map((h) => h.sector)).size })
      } catch {
        setError('Could not read balances right now. Please try again in a minute.')
        setHoldings(null)
      } finally {
        setLoading(false)
      }
    },
    [coins, connection, prices],
  )

  // Load when a wallet connects.
  const walletKey = publicKey?.toBase58()
  useEffect(() => {
    if (!walletKey) return
    // Next tick, so state updates happen outside the effect body.
    const t = setTimeout(() => void load(new PublicKey(walletKey), 'wallet'), 0)
    return () => clearTimeout(t)
  }, [walletKey, load])

  const onPaste = () => {
    try {
      void load(new PublicKey(pasted.trim()), 'paste')
    } catch {
      setError('That does not look like a Solana address.')
    }
  }

  const total = holdings?.reduce((a, h) => a + h.value, 0) ?? 0
  const yours = Object.fromEntries(
    sectors.map((s) => [s.id, total > 0 ? (holdings ?? []).filter((h) => h.sector === s.id).reduce((a, h) => a + h.value, 0) / total : 0]),
  )
  const top = total > 0 ? [...sectors].sort((a, b) => yours[b.id] - yours[a.id])[0] : null
  const missing = sectors.filter((s) => yours[s.id] === 0 && (marketShare[s.id] ?? 0) >= 0.05).map((s) => short(s.name))

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <WalletMultiButton style={{ backgroundColor: 'var(--gold)', color: 'var(--bg)', height: 36, fontSize: 13, borderRadius: 8 }} />
        <span className="text-xs text-gray-500">or check any address (read-only):</span>
        <div className="flex gap-2 flex-1 min-w-[240px]">
          <input
            value={pasted}
            onChange={(e) => setPasted(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onPaste()}
            placeholder="Paste a Solana wallet address"
            className="flex-1 min-w-0 rounded-lg px-3 py-2 text-xs bg-transparent text-gray-200 placeholder-gray-600 outline-none"
            style={{ border: '1px solid rgba(var(--gold-rgb),0.25)' }}
            aria-label="Solana wallet address"
          />
          <button
            onClick={onPaste}
            disabled={!pasted.trim() || loading}
            className="text-xs px-3 py-2 rounded-lg border hover:opacity-80 transition-opacity disabled:opacity-40"
            style={{ borderColor: 'rgba(var(--gold-rgb),0.4)', color: 'var(--gold)' }}
          >
            Check
          </button>
        </div>
      </div>

      {loading && <p className="text-sm text-gray-500">Reading balances…</p>}
      {error && <p className="text-sm" style={{ color: 'var(--down)' }}>{error}</p>}

      {!loading && holdings && holdings.length === 0 && (
        <p className="text-sm text-gray-400">
          None of the tokens in this wallet are in the 7 sectors yet. SOL and stablecoins are not counted, same as the chart.
        </p>
      )}

      {!loading && holdings && holdings.length > 0 && top && (
        <>
          <p className="text-sm text-gray-200 mb-1">
            Your biggest sector is {short(top.name)}, {pct(yours[top.id])} of your tracked tokens. The market has{' '}
            {pct(marketShare[top.id] ?? 0)} there.
            {missing.length > 0 && ` You hold nothing in ${missing.join(', ')}.`}
          </p>
          <p className="text-xs text-gray-500 mb-4">
            {usd(total)} across {holdings.length} {holdings.length === 1 ? 'token' : 'tokens'}
            {source === 'paste' ? ' at the pasted address' : ' in your wallet'}. SOL and stablecoins are left out.
          </p>

          <div className="space-y-2.5" role="table" aria-label="Your sector split compared with the market">
            {sectors.map((s, i) => {
              const y = yours[s.id]
              const m = marketShare[s.id] ?? 0
              return (
                <div key={s.id} role="row" className="grid grid-cols-[6.5rem_1fr_7.5rem] sm:grid-cols-[9rem_1fr_9rem] items-center gap-3 text-xs">
                  <span role="cell" className="text-gray-300 truncate">{short(s.name)}</span>
                  <div role="cell" className="relative h-3.5 rounded-sm" style={{ backgroundColor: 'rgba(var(--ink-rgb),0.05)' }}>
                    <div className="h-3.5 rounded-sm" style={{ width: `${y * 100}%`, backgroundColor: `var(--series-${i + 1})` }} />
                    {/* Market share marker */}
                    <div
                      className="absolute top-[-3px] bottom-[-3px] w-[2px]"
                      style={{ left: `calc(${m * 100}% - 1px)`, backgroundColor: 'var(--fg)' }}
                      title={`Market: ${pct(m)}`}
                    />
                  </div>
                  <span role="cell" className="text-right tabular-nums">
                    <span className="text-gray-200">{pct(y)}</span>
                    <span className="text-gray-500"> vs {pct(m)}</span>
                  </span>
                </div>
              )
            })}
          </div>
          <p className="text-[11px] text-gray-500 mt-2">
            Bar = your share. White line = the market&apos;s share of the 7 sectors.
          </p>

          <details className="mt-4">
            <summary className="cursor-pointer text-xs text-gray-400">Tokens counted ({holdings.length})</summary>
            <ul className="mt-2 grid sm:grid-cols-2 gap-x-6 gap-y-1 text-xs">
              {holdings.map((h) => (
                <li key={h.mint} className="flex justify-between text-gray-400">
                  <span>
                    {h.symbol} <span className="text-gray-600">· {short(sectors.find((s) => s.id === h.sector)?.name ?? '')}</span>
                  </span>
                  <span className="tabular-nums text-gray-300">{usd(h.value)}</span>
                </li>
              ))}
            </ul>
          </details>
        </>
      )}

      <p className="text-[11px] text-gray-600 mt-4">
        Read-only. Balances are read in your browser from Solana. Your address is not stored or sent to analytics. Not
        financial advice.
      </p>
    </div>
  )
}
