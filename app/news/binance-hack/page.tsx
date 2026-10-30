'use client'

import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { useRouter } from 'next/navigation'

export default function BinanceHackArticle() {
  const router = useRouter()

  const metrics = [
    { label: 'Assets Affected (Binance)', value: 'About $6.3B' },
    { label: 'Frozen On-Chain So Far', value: 'Nearly $3B' },
    { label: 'Still Held by Attacker (Elliptic)', value: 'About $3.33B' },
    { label: 'Wallet Hit', value: 'Hot wallet' },
    { label: 'Previous Record', value: 'Bybit, $1.5B (2025)' },
    { label: 'User Losses', value: 'Binance pledges to cover all' },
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
          The Binance Hack Is the Largest Ever. The Bigger Story Is What Happened Next.
        </h1>

        <div className="text-xs text-gray-600 mb-8">
          October 30, 2026 · 7 min read · Written by SolanaFeed
        </div>

        <div className="prose prose-invert max-w-none">
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            On October 29, Binance said a security incident affected about <span style={{ color: 'var(--gold)' }}>$6.3 billion</span> in assets. That makes it the largest crypto theft on record, roughly four times the Bybit hack of 2025. The headline number is shocking. But two other facts matter more. Nearly half the money was frozen within hours. And Binance says every customer will be covered. This article explains what happened, why the freeze worked, and what it teaches about where you keep your coins.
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
            What happened
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Binance says the attack started with a compromised laptop belonging to one of its DevOps engineers. That laptop gave the attacker access to an internal service that could submit withdrawals. Binance says it has found no evidence that a wallet private key leaked. Blockchain analytics firm Elliptic put it simply: the attacker got Binance&apos;s own systems to sign the transactions.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The target was a <span style={{ color: 'var(--gold)' }}>hot wallet</span>. A hot wallet is one that stays connected to the internet so an exchange can process withdrawals quickly. According to TRM Labs, the attacker prepared for at least 36 hours. Then, at 20:20 UTC, one transaction carried 50 pre-signed approvals. Three minutes and 24 seconds later, the hot wallet&apos;s entire balance moved to an attacker address. That single sweep included 167,464 ETH and 1.615 billion USDT.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Binance later said it found additional points of breach beyond the laptop. Co-CEO Richard Teng said the attack was not a one-click event. A full root cause has not been published yet.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Estimates of the total vary slightly. Chainalysis put the value at $5.91 billion at the time of theft. TRM Labs said $6.36 billion. Elliptic said $6.43 billion. TRM Labs and Chainalysis both link the attack to North Korea with high confidence. Elliptic urged some caution, citing differences in how the funds were laundered.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            The bigger story: the freeze
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Here is the part most headlines skip. Binance says nearly <span style={{ color: 'var(--gold)' }}>$3 billion</span> has been frozen on-chain so far. That happened because a large share of the stolen money was stablecoins, and stablecoin issuers can freeze tokens at a specific address.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>🧊 Tether:</span> Froze more than 1.567 billion USDT, according to CEO Paolo Ardoino.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>🧊 Circle:</span> Froze 800 million USDC, according to CEO Jeremy Allaire.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            <span style={{ color: 'var(--gold)' }}>🧊 Arbitrum Security Council:</span> Froze about $30 million in ETH and ARB, as reported by onchain investigator ZachXBT. Ripple and World Liberty Financial also froze smaller amounts.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Elliptic reported that the attacker held the stolen USDT for only 37 minutes on Ethereum and 46 minutes on Tron. That was enough time for the freezes to land. The attacker was trying to swap stablecoins into assets that cannot be frozen. A lot of it did not make it.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The rest is a different story. Elliptic estimates about $3.33 billion is still under the attacker&apos;s control across roughly 43 addresses. That includes about 511,861 ETH and 18,270 BTC. Native coins like ETH and BTC have no issuer, so there is nobody who can freeze them. Chainalysis also noted that a freeze can happen in minutes, but returning frozen funds to their owner can take months or years.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Will customers be made whole?
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Binance says user funds are safe. It has pledged to cover all losses using its <span style={{ color: 'var(--gold)' }}>SAFU fund</span> and its own company funds. SAFU stands for Secure Asset Fund for Users. Binance created it in 2018 as an emergency reserve for exactly this kind of event. It has been used before. In 2019, a hack took about 7,000 BTC from a Binance hot wallet, and SAFU covered the full loss.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            To be clear, this is a promise, not a finished payout. Binance paused all deposits and withdrawals while it rebuilt its withdrawal system. It said it expects withdrawals to resume in about 48 hours. We will update this article when that happens.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            If Binance follows through, customers lose nothing directly. That is a very different outcome from past exchange failures like Mt. Gox or FTX, where customers waited years and many never recovered everything. Still, the broader market felt it. Bitcoin fell about 5% after the news, dropping below $77,000.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            The freeze cuts both ways
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The same power that saved billions here is worth understanding. USDC and USDT can be frozen by their issuers. This applies on every chain they live on, including Solana. That is good news when a hacker holds them. It also means a stablecoin is only as neutral as the company behind it. Holding stablecoins in your own wallet removes exchange risk. It does not remove issuer risk. Neither is good or bad on its own. It is simply a different kind of trust.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            The real lesson: where your coins live
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Nobody who kept their own coins in a self-custody wallet lost anything in this hack. The attacker hit Binance&apos;s systems, not its customers&apos; personal wallets. That is the core idea behind the old saying, &quot;not your keys, not your coins.&quot; When your coins sit on an exchange, you are trusting that company&apos;s security, and its willingness to pay you back if something goes wrong. Binance can afford to. Many exchanges could not.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The goal is not to avoid exchanges. They are useful for buying, selling, and moving between assets. The goal is to avoid one single point of failure. Here are the common places people keep crypto, and the main risk of each.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>🏦 On an exchange:</span> Easiest to trade. You depend on the exchange&apos;s security, solvency, and withdrawal policy. Withdrawals can be paused, as happened here.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>📱 In a self-custody wallet:</span> Apps like Phantom or Solflare. You hold the keys. No exchange can freeze your access. But if your phone or browser is compromised, nobody can reverse it.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>🔒 On a hardware wallet:</span> The key stays on a separate device that never touches the internet directly. Every transaction needs a physical approval. Good for savings you rarely touch.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            <span style={{ color: 'var(--gold)' }}>👥 In a multisig:</span> A wallet that needs several approvals to move funds, such as two out of three keys. Common for teams and larger holdings. On Solana, Squads is a widely used option.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Many people split their holdings. A small amount stays on an exchange for trading. A spending amount sits in a phone wallet. Long-term savings go on a hardware wallet. If one layer fails, the others are untouched. Spreading across more than one exchange follows the same logic.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Self-custody has its own risks
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            This attack is a useful warning for individuals too. It reportedly began with one person&apos;s computer. TRM Labs and Elliptic pointed to likely social engineering, such as a fake coding test or a fake project. The same tricks target everyday users. If you hold your own keys, you are your own security team. Never share your seed phrase. Never sign a transaction you do not understand. Be careful with unexpected job offers, files, and links. Our <a href="/learn/wallet-security" className="underline" style={{ color: 'var(--gold)' }}>wallet security guide</a> covers the habits that matter most.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Known vs. unknown
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>Known:</span> About $6.3 billion was affected, a hot wallet was drained, nearly $3 billion is frozen, Tether and Circle froze over $2.3 billion between them, and Binance has pledged to cover all user losses.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            <span className="text-gray-200">Unknown:</span> The full root cause, when withdrawals actually resume, how much of the frozen money comes back, and how long recovery takes.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed">
            <span className="text-gray-600 text-xs">
              Disclaimer: This article is for informational purposes only and is not financial advice. Details come from public reporting and company statements as of October 30, 2026. Figures are early estimates and may change. Always do your own research.
            </span>
          </p>
        </div>
      </div>

      <Footer />
    </main>
  )
}
