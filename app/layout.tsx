import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import './globals.css'
import WalletProviderWrapper from './components/WalletProviderWrapper'
import ServiceWorker from './components/ServiceWorker'
import ChatWidget from './components/ChatWidget'

export const metadata: Metadata = {
  // Makes share image links absolute (https://www.solanafeed.com/...), not localhost. www is the main domain.
  metadataBase: new URL('https://www.solanafeed.com'),
  title: 'SolanaFeed — Your Daily Hub for Solana News, Projects and Swaps',
  description: 'SolanaFeed is your daily hub for everything Solana. Discover top projects, read breaking news, compare LSTs and stablecoins, and swap tokens powered by Jupiter — all in one place.',
  manifest: '/manifest.json',
  keywords: ['Solana', 'SOL', 'Solana news', 'Solana projects', 'Solana DeFi', 'token swap', 'LSTs', 'stablecoins', 'Jupiter swap'],
  authors: [{ name: 'SolanaFeed' }],
  creator: 'SolanaFeed',
  verification: {
    google: '_h04YZtfSVpN785-q_fgxfCBUyaXgUsU6LTcj4Ac0lI',
  },
  openGraph: {
    type: 'website',
    // No url here: it would be inherited by any page without its own openGraph.
    title: 'SolanaFeed — Your Daily Hub for Solana News, Projects and Swaps',
    description: 'SolanaFeed is your daily hub for everything Solana. Discover top projects, read breaking news, compare LSTs and stablecoins, and swap tokens powered by Jupiter — all in one place.',
    siteName: 'SolanaFeed',
    images: [
      {
        url: 'https://solanafeed.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SolanaFeed — The hub for everything Solana',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@SolanaFeedHQ',
    creator: '@SolanaFeedHQ',
    title: 'SolanaFeed — Your Daily Hub for Solana News, Projects and Swaps',
    description: 'SolanaFeed is your daily hub for everything Solana. Discover top projects, read breaking news, compare LSTs and stablecoins, and swap tokens powered by Jupiter — all in one place.',
    images: ['https://solanafeed.com/og-image.png'],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'SolanaFeed',
  },
  other: {
    'mobile-web-app-capable': 'yes',
  },
}

export const viewport: Viewport = {
  themeColor: '#C9A84C',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Set the theme before first paint: saved choice, else dark. Embeds (/embed/*) use ?theme= instead. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=location.pathname.indexOf('/embed/')===0?new URLSearchParams(location.search).get('theme'):localStorage.getItem('theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){}})()`,
          }}
        />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/icons/icon-192.png" type="image/png" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        {/* Jupiter Plugin */}
        <Script
          src="https://plugin.jup.ag/plugin-v1.js"
          strategy="beforeInteractive"
          data-preload
          defer
        />
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-Y3EM8BMSM8"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-Y3EM8BMSM8');
            `,
          }}
        />
      </head>
      <body style={{ backgroundColor: 'var(--bg)' }}>
        <ServiceWorker />
        <WalletProviderWrapper>
          {children}
        </WalletProviderWrapper>
        <ChatWidget />
      </body>
    </html>
  )
}