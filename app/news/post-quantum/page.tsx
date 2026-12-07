'use client'

import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { useRouter } from 'next/navigation'

export default function PostQuantumArticle() {
  const router = useRouter()

  const metrics = [
    { label: 'Announced', value: 'Dec 3, 2026' },
    { label: 'Asset Protection on Mainnet', value: 'Target Mar 31, 2027' },
    { label: 'Consensus Upgrade (Quantumglow)', value: 'Target end of 2027' },
    { label: 'Prototype Cluster Speed', value: '18.5k TPS' },
    { label: 'Main Candidate Scheme', value: 'Falcon-512' },
    { label: 'Action Needed Today', value: 'None for holders' },
  ]

  const schemes = [
    { name: 'Falcon-512', basis: 'Lattice', pubkey: '897 B', sig: '666 B' },
    { name: 'ML-DSA-44', basis: 'Lattice', pubkey: '1,312 B', sig: '2,420 B' },
    { name: 'SLH-DSA-128s', basis: 'Hash', pubkey: '32 B', sig: '7,856 B' },
    { name: 'Ed25519 (today)', basis: 'Curve', pubkey: '32 B', sig: '64 B' },
  ]

  const timeline = [
    { date: 'Apr 8', text: 'Anza releases Ed25519-PoKoS, a way to prove you own a wallet even after the curve is broken.' },
    { date: 'May 2', text: 'Blueshift publishes a Falcon implementation for onchain programs.' },
    { date: 'Jul 9', text: 'SIMD-0579 proposes a Keccak syscall to cut the cost of post-quantum checks.' },
    { date: 'Jul 30', text: 'Anza publishes Quantumglow. Firedancer publishes research on fast Falcon.' },
    { date: 'Sep 13', text: 'Blueshift adds ML-DSA to its Vector tooling.' },
    { date: 'Sep 15', text: 'Transaction v1 goes live. Max transaction size rises from 1,232 to 4,096 bytes.' },
    { date: 'Oct 11', text: 'First prototype cluster runs with post-quantum signatures at 18.5k TPS.' },
    { date: 'Oct 13', text: 'Squads tests post-quantum signatures for multisig.' },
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
          Solana Is Going Post-Quantum. Here Is the Plan, and Why It Moved Up.
        </h1>

        <div className="text-xs text-gray-600 mb-8">
          December 6, 2026 · 7 min read · Written by SolanaFeed
        </div>

        <div className="prose prose-invert max-w-none">
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            On December 3, the Solana Foundation published a dated plan to make Solana <span style={{ color: 'var(--gold)' }}>quantum resistant</span>. Core developers are targeting March 31, 2027 for asset protection on mainnet. A second upgrade to protect consensus is targeted for the end of 2027. The timing is not random. One day earlier, three U.S. agencies said AI labs had found results that touch today&apos;s cryptography. Here is what Solana is building, what it means for your wallet, and what is still unproven.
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
            The problem in plain terms
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Every Solana wallet is secured by a signature scheme called <span style={{ color: 'var(--gold)' }}>Ed25519</span>. Your private key signs. Your public key lets anyone check the signature. Today, nobody can work backward from a public key to the private key. A large enough quantum computer could. That is the whole threat.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            On Solana, your wallet address is your public key. So every funded address is already public. Bitcoin hides many public keys behind a hash until coins are spent. Solana does not. That makes a migration plan more important here, not less.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Validators have a second exposure. They vote using a different scheme, <span style={{ color: 'var(--gold)' }}>BLS12-381</span>, which Alpenglow brought in. It is also curve based. So both user funds and consensus need new math.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Why the timeline moved up
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            In April, the Foundation&apos;s message was calm. Quantum was years away, and a plan was ready if needed. In December the message changed to dates. On December 2, the NSA, CISA, and the Office of the National Cyber Director said U.S. AI companies had disclosed discoveries that affect some cryptography in use. They named no algorithm. They also said there is no immediate and widespread threat. But they urged a faster move to post-quantum standards.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The same day, eight large tech firms backed that call. The list includes Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, and Oracle. Solana&apos;s own post says Ed25519 may not hold up against quantum computers or advanced AI. So the risk is no longer only a far off machine. It is also faster math research.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Phase 1: Recovery keys for your assets
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The first upgrade adds <span style={{ color: 'var(--gold)' }}>recovery keys</span>. A new native program will let users register backup keys ahead of time. Each backup uses a different post-quantum scheme. If one scheme is ever broken, the network stops accepting it. Your funds then move to a backup key that is still safe. Think of it as a spare house key in a different kind of lock.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            The planned schemes are all NIST standards. They are much bigger than Ed25519, which is why the September jump in transaction size mattered.
          </p>

          <div className="mb-6 border border-gray-800 rounded-lg overflow-hidden text-xs sm:text-sm">
            <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] gap-2 px-3 sm:px-4 py-2 border-b border-gray-800 text-[10px] sm:text-xs text-gray-600 uppercase tracking-wider">
              <span>Scheme</span>
              <span>Math</span>
              <span className="text-right">Public key</span>
              <span className="text-right">Sig</span>
            </div>
            {schemes.map((s, i) => (
              <div
                key={s.name}
                className={`grid grid-cols-[1.5fr_1fr_1fr_1fr] gap-2 px-3 sm:px-4 py-3 ${
                  i !== schemes.length - 1 ? 'border-b border-gray-800' : ''
                }`}
              >
                <span className="text-gray-200 break-words">{s.name}</span>
                <span className="text-gray-500">{s.basis}</span>
                <span className="text-right text-gray-400">{s.pubkey}</span>
                <span className="text-right" style={{ color: 'var(--gold)' }}>{s.sig}</span>
              </div>
            ))}
          </div>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Falcon is the front runner. Anza and Firedancer studied the problem separately and both landed on it. It has the smallest signatures of the three. Still, a Falcon signature is about 10 times bigger than an Ed25519 one.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            What if you never register a backup?
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            This is the clever part. Anza built <span style={{ color: 'var(--gold)' }}>Ed25519-PoKoS</span>, a zero knowledge proof. If your wallet came from a seed phrase, you can prove you hold that seed without revealing it. That proof still works after the curve is broken. So most normal wallets have a path to safety even if the owner acts late. Keys that were imported without a seed phrase are the gap. Solana says a migration path for those is coming, with no details yet.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Phase 2: Quantumglow for consensus
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The second upgrade is <span style={{ color: 'var(--gold)' }}>Quantumglow</span>, from Anza. It builds on Alpenglow, which went live in October. It swaps BLS12-381 for a custom hash based scheme called Ax. Hash based signatures rely on simpler math that is widely seen as quantum safe. Solana says Ax signatures fit in one network packet and verify fast. The target is mainnet by the end of 2027.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            What already happened in 2026
          </h2>

          <div className="mb-6 border border-gray-800 rounded-lg overflow-hidden">
            {timeline.map((t, i) => (
              <div
                key={t.date + t.text}
                className={`flex gap-4 px-4 py-3 text-sm ${
                  i !== timeline.length - 1 ? 'border-b border-gray-800' : ''
                }`}
              >
                <span className="shrink-0 w-14" style={{ color: 'var(--gold)' }}>{t.date}</span>
                <span className="text-gray-400">{t.text}</span>
              </div>
            ))}
          </div>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            There is also an older option. The <span style={{ color: 'var(--gold)' }}>Solana Winternitz Vault</span>, released by Dean Little in January 2025, is an opt in vault that uses one time hash based signatures. Each spend closes the vault and opens a new one with fresh keys. It works today, but it is a niche tool, not a network wide fix.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Who needs to do what
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>👛 Holders:</span> Nothing today. Keep your seed phrase safe, because it may become your proof of ownership. Be wary of anyone telling you to &quot;migrate now&quot; before the program exists. That is a likely scam angle.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>🛠️ Developers and wallets:</span> Plan for backup key registration and Ed25519-PoKoS proofs.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>🖥️ Validators:</span> Prepare for Quantumglow by the end of 2027.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            <span style={{ color: 'var(--gold)' }}>🏦 Exchanges and custodians:</span> Plan backup key registration for the accounts they manage.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Solana is not alone
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Other chains moved the same week. Zcash developers proposed a hash based scheme called Bonsai. Injective said it will adopt NIST lattice cryptography, with no date. Stellar already plans a quantum resistant signer option by the end of 2027. What stands out about Solana is the detail. It has dates, a running test cluster, and two client teams aligned on Falcon.
          </p>

          <h2 className="text-lg font-medium text-gray-200 mb-3 mt-8">
            Proven vs. unproven
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            <span style={{ color: 'var(--gold)' }}>Proven:</span> Post-quantum signatures ran on a prototype cluster at 18.5k TPS. Larger transactions are live. Falcon code exists from Anza, Firedancer, and Blueshift. Squads has tested it.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            <span className="text-gray-200">Unproven:</span> Hitting March 31 on mainnet. Speed on mainnet with bigger signatures. The fix for keys without a seed phrase. Quantumglow in production. And how many users will actually register backups.
          </p>

          <p className="text-gray-400 text-sm leading-relaxed">
            <span className="text-gray-600 text-xs">
              Disclaimer: This article is for informational purposes only and is not financial advice. Dates are targets set by core developers and may change. The 18.5k TPS figure comes from a prototype cluster, not mainnet. Details reflect the Solana Foundation&apos;s December 3 post and public reporting as of December 6, 2026. Always do your own research.
            </span>
          </p>
        </div>
      </div>

      <Footer />
    </main>
  )
}
