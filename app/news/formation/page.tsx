'use client'

import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { useRouter } from 'next/navigation'

export default function FormationArticle() {
  const router = useRouter()

  const metrics = [
    { label: 'Venue Operator', value: 'Formation Securities' },
    { label: 'Status', value: 'SEC notified Nov 9, not an approval' },
    { label: 'Trading Target', value: 'Early 2027' },
    { label: 'First Stocks Named', value: 'Galaxy, Exodus, Forward Industries' },
    { label: 'Trading Tech', value: 'Licensed from Orca' },
    { label: 'Hours', value: '24/7, verified wallets only' },
    { label: 'Legal Basis', value: 'SEC Innovation Exemption (5 years)' },
  ]

  return (
    <main className="bg-[var(--bg)] min-h-screen text-gray-100">
      <Navbar />

      <div className="max-w-2xl mx-auto px-6 md:px-8 py-12">
        <button
          onClick={() => router.push('/news')}
          className="text-xs mb-8 hover:opacity-80 transition-opacity flex items-center gap-2"
          style={{ color: 'var(--gold)' }}
        >
          ← Back to news
        </button>

        <div className="text-xs font-medium uppercase tracking-widest mb-4" style={{ color: 'var(--gold)' }}>
          SolanaFeed Research
        </div>

        <h1 className="text-3xl font-medium text-gray-100 leading-snug mb-4">
          A 24/7 Stock Market on Solana? Formation Just Told the SEC It Plans One.
        </h1>

        <div className="text-xs text-gray-600 mb-8">
          November 11, 2026 · 6 min read · Written by SolanaFeed
        </div>

        <div className="prose prose-invert max-w-none">
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            On November 9, a company called <span style={{ color: 'var(--gold)' }}>Formation Securities</span> told the SEC it plans to run a tokenized stock venue on Solana. The pitch is simple. Trade real company shares around the clock, and settle each trade on-chain in seconds. Formation is targeting early 2027. The first named stocks are Galaxy Digital, Exodus Movement, and Forward Industries. This is not an approval, and nothing trades yet. But it is the clearest sign so far that US-regulated stock trading could run on Solana. Here is what was announced, how it would work, and what is still unknown.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Key facts at a glance
          </h2>

          <div className="mb-8 border border-gray-800 rounded-lg overflow-hidden">
            {metrics.map((m, i) => (
              <div
                key={m.label}
                className={`flex justify-between items-center gap-4 px-4 py-3 text-sm ${
                  i !== metrics.length - 1 ? 'border-b border-gray-800' : ''
                }`}
              >
                <span className="text-gray-500">{m.label}</span>
                <span className="text-right" style={{ color: 'var(--gold)' }}>{m.value}</span>
              </div>
            ))}
          </div>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            What was announced
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Formation filed a public notice saying it intends to operate a <span style={{ color: 'var(--gold)' }}>tokenized securities venue</span> on Solana. A tokenized stock is a token that represents a real share of a company. Formation calls this the first such venue on Solana. That is the company&apos;s own claim.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Formation licenses its trading software from <span style={{ color: 'var(--gold)' }}>Orca</span>, one of Solana&apos;s longest running exchanges. According to its notice, Formation is a subsidiary of a company called Valcrest. Its president is Christopher Montagano. He said Formation intends to &quot;build this market together with issuers.&quot;
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Securitize and Superstate are expected to supply tokenized shares. Securitize CEO Carlos Domingo said each Securitize token is backed by a real share held by its broker-dealer. Distribution partners named include Alpaca, Anchorage Digital, BitGo, Fireblocks, Jito&apos;s JTX, CoinList&apos;s Passage, Solflare, and Squads.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            The rule that makes this possible
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            On September 17, 2026, the SEC issued what it calls an <span style={{ color: 'var(--gold)' }}>Innovation Exemption</span>. It is a five-year order. It lets eligible tokenized US stocks trade on public blockchains without the venue registering as a full stock exchange. There are conditions. Here are the main ones.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>🗳️ Same rights:</span> Tokenized shares must carry the same voting and dividend rights as regular shares. The company&apos;s transfer agent still keeps the official shareholder record.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>⏸️ Halts follow the stock:</span> If the real stock is halted, the token must stop trading too.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>✉️ Companies can object:</span> If a third party tokenized a company&apos;s shares, the venue must notify that company in writing. It then has at least 30 days to object before trading starts.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            <span style={{ color: 'var(--gold)' }}>📏 Size limits:</span> Venues can list a limited number of stocks. They can also only trade a small slice of each stock&apos;s normal daily volume. For the most active tier of stocks, that cap is 0.25%.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The SEC is still taking public comment on the exemption, so its terms could change.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            How trading would work
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            There is no order book. Instead, all trades run through <span style={{ color: 'var(--gold)' }}>permissioned AMM pools</span>. An AMM, or automated market maker, is a pool of two assets that sets prices by formula. Most Solana swaps already work this way. The difference is the word permissioned. Only wallets that have passed identity checks and sanctions screening can trade or add liquidity.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Users keep the tokens in their own wallets. Formation says it never holds user assets or private keys. Each trade settles atomically on Solana. Atomic means both sides of the trade happen together or not at all. Today, a normal stock trade takes a full business day to settle.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            There are limits on what you can trade against. Per the notice, tokenized stocks can only be swapped for tokenized money market funds or crypto assets that are not securities, such as stablecoins. Formation also keeps admin control of the smart contracts. That includes pausing trades, setting fees, and managing the list of approved wallets.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Why the first stocks make sense
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The three launch names are crypto-friendly companies. Galaxy Digital is a crypto financial firm. Exodus makes a popular self-custody wallet. Forward Industries holds a large SOL treasury. These are companies likely to welcome tokenization, not fight it.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            That matters. A rival venue backed by OKX and Intercontinental Exchange, the parent of the NYSE, filed a similar notice on November 5. It drew objections from 67 companies that did not want their shares tokenized there. Every Magnificent Seven stock opted out. As of November 9, no issuer had objected to Formation.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            What it means for Solana
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Formation says it picked Solana for speed, low costs, and its track record with tokenized assets. Solana now holds more than <span style={{ color: 'var(--gold)' }}>$5 billion</span> in tokenized real-world assets, not counting stablecoins. You can track that number live on our <a href="/rwas" className="underline" style={{ color: 'var(--gold)' }}>RWAs page</a>.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Tokenized stocks are only part of that total. RWA.xyz put Solana&apos;s tokenized stock value at about $575 million this week, behind Ethereum at $747 million and BNB Chain at $1.7 billion. Most tokenized stocks on Solana today, like xStocks, are not available to US residents. A venue built on US rules could change who is able to trade, if it launches as planned.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Solana is not the only chain in the race. The NYSE has picked Avalanche to settle its own planned tokenized securities platform. And not everyone is convinced. Nasdaq warned in September that tokenized stock trading could have unforeseen effects on liquidity and price discovery.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Known vs. unknown
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>Known:</span> Formation notified the SEC on November 9. It plans a 24/7 venue on Solana using Orca&apos;s technology. It names Galaxy, Exodus, and Forward Industries as the first stocks. Only verified wallets will be able to trade. The target is early 2027.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            <span className="text-gray-200">Unknown:</span> The exact launch date. Fees. How deep the liquidity will be. Which other companies will join. Whether the SEC changes the exemption after public comment.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed">
            <span className="text-gray-600 text-xs">
              Disclaimer: This article is for informational purposes only and is not financial advice. Details come from Formation&apos;s public notice, the SEC&apos;s exemption order, and news reports as of November 11, 2026. Plans may change before launch. Tokenized securities carry issuer, legal, and access risks. Always do your own research.
            </span>
          </p>
        </div>
      </div>

      <Footer />
    </main>
  )
}
