'use client'

import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { useRouter } from 'next/navigation'

export default function GoogleMpcArticle() {
  const router = useRouter()

  const metrics = [
    { label: 'Status', value: 'Private preview' },
    { label: 'Commercial Launch', value: 'Early 2027' },
    { label: 'Announced', value: 'Oct 28, 2026' },
    { label: 'Alphabet Already Uses It On', value: 'Ethereum and Solana' },
    { label: 'Signing Schemes', value: 'ECDSA and Ed25519' },
    { label: 'Pricing', value: 'Not disclosed' },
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
          Google Previews a Crypto Custody System for Banks, and Alphabet Already Runs It on Solana
        </h1>

        <div className="text-xs text-gray-600 mb-8">
          October 29, 2026 · 6 min read · Written by SolanaFeed
        </div>

        <div className="prose prose-invert max-w-none">
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Google is entering crypto custody. On October 28, Google Cloud showed <span style={{ color: 'var(--gold)' }}>Google Multi-Party Compute</span> at its first digital assets symposium in New York. It is a service for banks and other institutions to store and move crypto without any single machine holding the full private key. It is still in private preview. But one detail matters for this site: Alphabet, Google&apos;s parent company, is already using it to secure its own assets on Ethereum and Solana.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Key facts at a glance
          </h2>

          <div className="mb-8 border border-gray-800 rounded-lg overflow-hidden">
            {metrics.map((m, i) => (
              <div
                key={m.label}
                className={`flex justify-between items-center px-4 py-3 text-sm ${
                  i !== metrics.length - 1 ? 'border-b border-gray-800' : ''
                }`}
              >
                <span className="text-gray-500">{m.label}</span>
                <span style={{ color: 'var(--gold)' }}>{m.value}</span>
              </div>
            ))}
          </div>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            What Google announced
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The service helps institutions protect and transfer crypto and tokenized assets. Several design partners and major financial institutions are testing it. Google has not named any of them. Commercial availability is planned for early 2027, and there is no price yet. Google told CoinDesk it has never offered a dedicated multiparty computation custody product for crypto before.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Alphabet is the only confirmed user. Google did not say which assets Alphabet is securing, or how much.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            How it works, in plain English
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            A normal wallet has one private key. Whoever holds that key can move the money. That makes the key a single point of failure. If it is stolen, everything is gone.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Multiparty computation, or MPC, splits the key into <span style={{ color: 'var(--gold)' }}>shares</span>. Each share lives in a separate environment. To sign a transaction, the parties work together to produce the signature. The full key is never put back together in one place. Google says institutions can spread the shares across Google Cloud, their own hardware, and other cloud providers.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            What the product adds
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>🔐 Split signing:</span> No single system can approve a transfer alone.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>📋 Policy checks:</span> Transactions are checked against rules before they are signed, such as spending limits, allowed destinations, and multiple approvers.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            <span style={{ color: 'var(--gold)' }}>♻️ Key recovery:</span> The service includes a way to recover keys, which is a common fear for institutions that cannot afford to lose access.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Why Solana is part of the story
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The service supports two signing schemes. ECDSA is used by Bitcoin and Ethereum wallets. <span style={{ color: 'var(--gold)' }}>Ed25519</span> is the scheme Solana uses. So Solana support is built in at the cryptography level.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            There is one loose end. Solana Compass reportedly noted that Google&apos;s public documentation still lists Solana as coming soon, while Google told CoinDesk that Alphabet already runs the system on Solana. Those may not conflict. The docs may simply lag the private preview. But it is worth watching when the docs update.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            For Solana, the bigger point is who this is built for. Banks that custody tokenized assets, stablecoins, and RWAs need infrastructure like this. A Big Tech custody option that already handles SOL makes it easier for those institutions to hold Solana assets. We track those assets on our <a href="/rwas" className="underline" style={{ color: 'var(--gold)' }}>RWA page</a>.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            What MPC does not solve
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Google framed the launch around rising private key theft and growing AI and quantum concerns. Ethereum researcher Justin Drake has warned that AI could find shortcuts that break wallet signatures, possibly within months in a worst case. CoinDesk noted that no AI system has shown it can break the signatures protecting Bitcoin or Ethereum wallets.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Here is our read. MPC protects the key from being stolen. It does not change the math behind the signature. The output is still a standard ECDSA or Ed25519 signature, checked against a public key. If someone could break that math, splitting the key would not help. So MPC answers the theft problem, not the quantum or AI math problem. Those need different fixes, like new signature schemes.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            The competition
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            This puts Google up against specialist custody providers like Fireblocks, BitGo, and Fordefi. Google argues that its banking relationships and security expertise give it an edge. The real test is whether institutions will trust Google with critical financial infrastructure, and how much of it they will hand over.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            What it means for regular users
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Nothing changes for you this year. This is an institutional product, and it is not available yet. But the idea is useful at any size: do not rely on one point of failure. For individuals, that looks like a hardware wallet, a separate vault wallet, and never sharing your seed phrase. Our <a href="/learn/wallet-security" className="underline" style={{ color: 'var(--gold)' }}>wallet security guide</a> covers the habits that matter most.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Known vs. unknown
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>Known:</span> The service exists, it is in private preview, Alphabet uses it on Ethereum and Solana, it supports ECDSA and Ed25519, and commercial launch is planned for early 2027.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            <span className="text-gray-200">Unknown:</span> Who the testing institutions are, what assets and amounts Alphabet secures, the price, and exactly when Solana appears in the public docs.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed">
            <span className="text-gray-600 text-xs">
              Disclaimer: This article is for informational purposes only and is not financial advice. Details come from public reporting and company statements as of October 29, 2026. The service is in private preview and plans may change. Always do your own research.
            </span>
          </p>
        </div>
      </div>

      <Footer />
    </main>
  )
}
