'use client'

import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { useRouter } from 'next/navigation'

export default function CoinGeckoArticle() {
  const router = useRouter()

  const metrics = [
    { label: 'Announced', value: 'November 17, 2026' },
    { label: 'Buyer', value: 'Solana Foundation' },
    { label: 'Stake', value: 'Majority, per the Foundation' },
    { label: 'Price', value: 'Not disclosed' },
    { label: 'Registered Users', value: 'About 18 million' },
    { label: 'Apps Using Its API', value: 'About 180,000' },
    { label: 'Founders', value: 'Bobby Ong and TM Lee' },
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
          The Solana Foundation Now Backs CoinGecko. Here Is What Changes, and What Does Not.
        </h1>

        <div className="text-xs text-gray-600 mb-8">
          November 25, 2026 · 5 min read · Written by SolanaFeed
        </div>

        <div className="prose prose-invert max-w-none">
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            On November 17, the <span style={{ color: 'var(--gold)' }}>Solana Foundation</span> said it had taken a majority stake in <span style={{ color: 'var(--gold)' }}>CoinGecko</span>. CoinGecko is one of the most used crypto price sites in the world. Millions of people check it every day, and thousands of apps pull their prices from it. The price of the deal was not disclosed. CoinGecko says its site, app, and data will keep working as usual. Here is what was announced, why it matters, and the questions it raises.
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
            What is CoinGecko?
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            CoinGecko tracks prices, trading volume, and market value for crypto assets. It was started by Bobby Ong and TM Lee and has run for more than a decade. It reports about <span style={{ color: 'var(--gold)' }}>18 million</span> registered users. Its data feed, called an API, is used by about <span style={{ color: 'var(--gold)' }}>180,000</span> apps and businesses. An API is a way for one app to pull data from another automatically.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            CoinGecko also runs <span style={{ color: 'var(--gold)' }}>GeckoTerminal</span>, which tracks tokens trading on decentralized exchanges. The live top tokens table on our homepage uses GeckoTerminal data. So this deal touches SolanaFeed directly.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            What was announced
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The Solana Foundation is a nonprofit that supports the Solana network. Vibhu Norby, a product lead at the Foundation, said on X that it now holds a majority stake in CoinGecko. Several news outlets reported the same.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            CoinGecko&apos;s own post used softer words. It said the company is entering its next phase of growth &quot;backed by Solana Foundation.&quot; It did not use the word majority. It did not give a stake size or a price. Some outlets pointed out this gap. Until the terms are public, we do not know exactly how much control the Foundation has.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            What CoinGecko says stays the same
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>🌐 Business as usual:</span> In CoinGecko&apos;s words, &quot;Our website, app and API will continue operating as usual.&quot;
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>📐 Open methods:</span> CoinGecko says it will &quot;remain committed to transparent, publicly accessible methodologies.&quot; A methodology is the set of rules for how prices and rankings are calculated.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            <span style={{ color: 'var(--gold)' }}>👥 Same founders:</span> The announcement was signed by Bobby and TM. No change to their roles has been announced.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            What could change
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            CoinGecko named three areas of focus. The first is <span style={{ color: 'var(--gold)' }}>data</span>, with wider coverage of on-chain assets, real-world assets, and derivatives. Real-world assets, or RWAs, are tokens tied to things like stocks, bonds, or funds. The second is market research tools. The third is <span style={{ color: 'var(--gold)' }}>trading</span>, where CoinGecko says it is &quot;exploring new capabilities.&quot;
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            News reports say the plan includes trading powered by Solana inside CoinGecko&apos;s site and mobile app. That would let people research a token and trade it in one place. No launch date has been given. CoinGecko&apos;s own post does not describe a finished trading product yet.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            The neutrality question
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            CoinGecko covers every major chain, not just Solana. Many people trust it because it is seen as neutral. Now a group tied to one chain owns a big part of it. Some observers are asking whether that could affect rankings, listings, or which trading routes the app shows first.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            This is not new in crypto. Binance, the largest crypto exchange, bought rival price site <span style={{ color: 'var(--gold)' }}>CoinMarketCap</span> in 2020. CoinMarketCap kept operating and remains widely used. Even so, readers of both sites may want to watch how listings and data rules change over time. CoinGecko&apos;s promise to keep its methods public is the main thing to hold it to.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            What it means for Solana
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The deal gives Solana a direct line to one of crypto&apos;s biggest audiences. If trading arrives in the CoinGecko app, it could send new users to Solana apps without them ever visiting a Solana website. It also fits the Foundation&apos;s focus on tokenized stocks and RWAs. Better data on those assets helps them grow. You can track Solana&apos;s tokenized assets on our <a href="/rwas" className="underline" style={{ color: 'var(--gold)' }}>RWAs page</a>.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The timing was busy. One day earlier, on November 16, the Foundation dropped the &quot;mainnet beta&quot; label that Solana has carried since 2020. Both moves came during a hard month for the SOL price. Neither changes anything you need to do as a user. Your tokens and wallets stay the same.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Known vs. unknown
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>Known:</span> The Solana Foundation now backs CoinGecko and says its stake is a majority. CoinGecko says its site, app, and API keep running as usual. It plans more on-chain and RWA data and is exploring trading.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            <span className="text-gray-200">Unknown:</span> The price. The exact stake size. What control rights the Foundation has. When, or if, trading launches in the app. Whether listing rules change.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed">
            <span className="text-gray-600 text-xs">
              Disclaimer: This article is for informational purposes only and is not financial advice. Details come from CoinGecko&apos;s announcement, public posts by the Solana Foundation, and news reports as of November 25, 2026. Deal terms were not disclosed and plans may change. Always do your own research.
            </span>
          </p>
        </div>
      </div>

      <Footer />
    </main>
  )
}
