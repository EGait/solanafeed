'use client'

import '@solana/wallet-adapter-react-ui/styles.css'
import { useEffect, useMemo } from 'react'
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react'
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base'
import { clusterApiUrl } from '@solana/web3.js'
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui'
import { PhantomWalletAdapter } from '@solana/wallet-adapter-phantom'
import { SolflareWalletAdapter } from '@solana/wallet-adapter-solflare'
import { CoinbaseWalletAdapter } from '@solana/wallet-adapter-coinbase'
import { SEEKER_RELAY_DOMAIN } from '../lib/config'

type Props = {
  children: React.ReactNode
}

// Guard so React strict mode or re-renders never register twice.
let walletsRegistered = false

export default function AppWalletProvider({ children }: Props) {
  const network = WalletAdapterNetwork.Mainnet

  // Register the mobile wallet options once, in the browser only.
  useEffect(() => {
    if (walletsRegistered) return
    walletsRegistered = true

    const identity = {
      name: 'SolanaFeed',
      uri: window.location.origin,
      icon: '/icon.png',
    }

    // Generic Mobile Wallet Adapter for any Android wallet.
    import('@solana-mobile/wallet-standard-mobile')
      .then(
        ({
          registerMwa,
          createDefaultAuthorizationCache,
          createDefaultChainSelector,
          createDefaultWalletNotFoundHandler,
        }) => {
          registerMwa({
            appIdentity: identity,
            authorizationCache: createDefaultAuthorizationCache(),
            chains: ['solana:mainnet'],
            chainSelector: createDefaultChainSelector(),
            onWalletNotFound: createDefaultWalletNotFoundHandler(),
          })
        }
      )
      .catch((err) => console.error('MWA register failed:', err))

    // One tap "Connect with Seeker".
    import('@solana-mobile/seeker-connect-wallet-standard')
      .then(({ registerSeekerConnect }) => {
        registerSeekerConnect({ identity, relayDomain: SEEKER_RELAY_DOMAIN })
      })
      .catch((err) => console.error('Seeker Connect register failed:', err))
  }, [])

  const wallets = useMemo(
    () => [
      new PhantomWalletAdapter(),
      new SolflareWalletAdapter(),
      new CoinbaseWalletAdapter(),
    ],
    []
  )

  return (
    // Helius RPC on the live site. Without it (for example a judge running the repo
    // locally), fall back to Solana's public mainnet RPC: slower, rate-limited, but works.
    <ConnectionProvider endpoint={process.env.NEXT_PUBLIC_HELIUS_RPC || clusterApiUrl(network)}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          {children}
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  )
}
