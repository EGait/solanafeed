'use client'

import Image from 'next/image'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { useRouter } from 'next/navigation'

export default function ScoutFinanceArticle() {
  const router = useRouter()

  const metrics = [
    { label: 'App', value: 'SCOUT by Scout Finance, Corp.' },
    { label: 'Covers', value: 'Stocks and crypto' },
    { label: 'Headline Feature', value: 'Scout AI: ask about any ticker' },
    { label: 'Crypto Data', value: 'CoinGecko' },
    { label: 'On-Chain Verification', value: 'Solana, via Helius' },
    { label: 'Wallet', value: 'Non-custodial' },
    { label: 'Price', value: 'Free tier, no card needed' },
    { label: 'Platforms', value: 'iOS and Android' },
  ]

  const shot = (src: string, h: number, alt: string, caption: string) => (
    <figure className="mb-8">
      <div
        className="rounded-lg overflow-hidden"
        style={{ border: '1px solid rgba(var(--gold-rgb),0.2)' }}
      >
        <Image src={src} alt={alt} width={1120} height={h} className="w-full h-auto" />
      </div>
      <figcaption className="text-xs text-gray-600 mt-2">{caption}</figcaption>
    </figure>
  )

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
          What Is Scout Finance? An AI Research App for Any Ticker, Stock or Crypto
        </h1>

        <div className="text-xs text-gray-600 mb-8">
          November 13, 2026 · 6 min read · Written by SolanaFeed
        </div>

        <div className="prose prose-invert max-w-none">
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Type <span style={{ color: 'var(--gold)' }}>$BONK</span>. Then $JUP, $AAPL, $TSLA, or $PENGU. <span style={{ color: 'var(--gold)' }}>Scout AI</span> answers questions about any of them, stock or crypto, in one chat. That is the headline feature of SCOUT, a mobile app from Scout Finance. It also tracks Congress trades, checks tokens for scams, and verifies crypto trades on Solana. Here is what it does, what is Solana-native about it, and what we could not check.
          </p>

          {shot(
            '/scout-finance-site-hero.jpg', 640,
            'SCOUT homepage: Your edge in every market',
            'The SCOUT homepage at scoutfinance.io. Screenshot taken November 13, 2026.'
          )}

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
            Scout AI: one search box for every asset
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Most research tools pick a side. Stock apps ignore memecoins. Crypto apps ignore Apple. Scout AI does both. You type a ticker, like $BONK or $AAPL, and ask a question in plain words. You can also paste a Solana mint address. A mint address is the unique ID of a token on Solana. The app works out whether the asset is a stock or a crypto token. Then it pulls live data for it.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The company says answers are backed by real financial data, not just the AI&apos;s general memory. That matters. A general chatbot can make up numbers. An AI that reads live prices and filings has less room to guess. For crypto, SCOUT says its data comes from <span style={{ color: 'var(--gold)' }}>CoinGecko</span>, a widely used price data site.
          </p>

          {shot(
            '/scout-finance-site-steps.jpg', 450,
            'How SCOUT works in four steps: search, research, follow the smart money, trade and share',
            'SCOUT describes its flow in four steps, starting from a ticker search.'
          )}

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Inside the app
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Here is what it looks like on a phone. The home screen opens with a morning brief and live prices for stocks and crypto side by side. Below that is a feed of posts. Each post links to the stock or token it mentions.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The AI Crypto Report gives each asset a <span style={{ color: 'var(--gold)' }}>SCOUT Score</span> out of 100. Bitcoin scored 52, or Neutral, on the day we checked. The report also runs a security check and sums up the latest news, with links to the original stories. An Ask Scout button opens the AI chat for that asset. The free tier includes one crypto report per day.
          </p>

          <div className="grid grid-cols-2 gap-3 mb-2">
            {[
              { src: '/scout-finance-app-home.jpg', alt: 'SCOUT app home screen with SPY and BTC prices, a morning brief, and the social feed' },
              { src: '/scout-finance-app-report.jpg', alt: 'SCOUT AI Crypto Report for Bitcoin showing a SCOUT Score of 52, Neutral, a security pass, and news' },
            ].map((img) => (
              <div
                key={img.src}
                className="rounded-lg overflow-hidden"
                style={{ border: '1px solid rgba(var(--gold-rgb),0.2)' }}
              >
                <Image src={img.src} alt={img.alt} width={776} height={1568} className="w-full h-auto" />
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-600 mb-8">
            Left: the home screen. Right: an AI Crypto Report for Bitcoin. Screenshots taken November 13, 2026. Scores and prices change daily.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            What else is in the app
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>📊 AI reports:</span> One tap builds a full report on a stock or token. It covers fundamentals, valuation, analyst targets, and a bull vs. bear case.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>🏛️ Smart money tracking:</span> SCOUT decodes 13F filings. These are the quarterly reports big funds file to show what they hold. It also shows trades by members of Congress and company insiders.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>🛡️ Token safety checks:</span> Before a crypto trade, SCOUT screens for honeypots. A honeypot is a token you can buy but cannot sell. It also checks mint authority, which shows whether someone can still create more tokens. And it checks how concentrated the holders are.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>💼 Portfolio tracking:</span> Connect a Solana wallet and SCOUT tracks your profit and loss automatically. It uses FIFO cost basis. FIFO means first in, first out. Your oldest coins count as sold first.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            <span style={{ color: 'var(--gold)' }}>💬 Social feed:</span> Users post ideas tagged with tickers, join group chats, and message each other. There is also a leaderboard ranked by real profit. Paper trading does not count.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            The Solana part: trades you cannot fake
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Crypto Twitter is full of profit screenshots. Many are cropped or edited. SCOUT&apos;s answer is to skip screenshots entirely. It reads your trade history straight from the Solana blockchain. It does this through <span style={{ color: 'var(--gold)' }}>Helius</span>, a well known Solana data provider. If a trade is not on-chain, it does not count on the leaderboard.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The wallet is <span style={{ color: 'var(--gold)' }}>non-custodial</span>. That means SCOUT does not hold your coins or your keys. You do. This is the same model Phantom and Solflare use. You can swap tokens inside the app from that wallet.
          </p>

          {shot(
            '/scout-finance-site-crypto.jpg', 500,
            'SCOUT crypto features: verified on-chain trades, crypto AI reports, portfolio tracking, non-custodial swaps',
            'SCOUT’s crypto features, as listed on its website.'
          )}

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            A naming note
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            A different company used the name &quot;Scout Finance&quot; about ten years ago. It was a New York stock research app. It has nothing to do with this one. The SCOUT in this article is from Scout Finance, Corp. Its site is <span style={{ color: 'var(--gold)' }}>scoutfinance.io</span>.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Known vs. unknown
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>Known:</span> SCOUT is live on iOS and Android with a free tier. Scout AI covers both stocks and crypto by ticker. Crypto trades are verified on Solana through Helius. The wallet is non-custodial.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            <span className="text-gray-200">Unknown:</span> We found no public funding, user numbers, or independent reviews yet. The features above come from SCOUT&apos;s own website and app listings. How accurate the AI answers are is still to be tested by users. Judge each report on its own merits.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            As with any app that asks for a wallet connection, check that you are on the real domain. Read what you are approving before you sign.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed">
            <span className="text-gray-600 text-xs">
              Disclaimer: This article is for informational purposes only and is not financial advice. It is not an endorsement of SCOUT or any trading or research tool. Features described reflect Scout Finance&apos;s own public claims as of November 13, 2026, and have not been independently verified. AI-generated research can be wrong. Always do your own research before connecting a wallet to any app.
            </span>
          </p>
        </div>
      </div>

      <Footer />
    </main>
  )
}
