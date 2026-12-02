// Data credits, worded per CoinGecko's attribution guide
// (brand.coingecko.com/resources/attribution-guide): a listed phrase, linked,
// placed right above or below the data it covers.

const UTM = '?utm_source=solanafeed&utm_medium=referral'

// Market data from the CoinGecko API (prices, market caps).
export function CoinGeckoCredit({ className = '' }: { className?: string }) {
  return (
    <span className={className}>
      Powered by{' '}
      <a href={`https://www.coingecko.com/en/api/${UTM}`} target="_blank" rel="noopener" style={{ color: 'var(--gold)' }}>
        CoinGecko API
      </a>
    </span>
  )
}

// Onchain DEX data (GeckoTerminal, served through the CoinGecko API).
export function GeckoTerminalCredit({ className = '' }: { className?: string }) {
  return (
    <span className={className}>
      On-chain data provided by{' '}
      <a href={`https://www.geckoterminal.com${UTM}`} target="_blank" rel="noopener" style={{ color: 'var(--gold)' }}>
        GeckoTerminal
      </a>
    </span>
  )
}
