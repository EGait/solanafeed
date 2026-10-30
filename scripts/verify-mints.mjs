// scripts/verify-mints.mjs
// Checks every mint on your RWA page against the Tokens registry in one call.
// Run:  node --env-file=.env.local scripts/verify-mints.mjs
const KEY = process.env.TOKENS_API_KEY
if (!KEY) { console.error('Set TOKENS_API_KEY in .env.local'); process.exit(1) }

const MINTS = {
  TSLAx: 'XsDoVfqeBukxuZHWhdvWHBhgEHjGNst4MLodqsJHzoB',
  NVDAx: 'Xsc9qvGR1efVDFGLrVsmkzv3qi45LTBjeUKSPmx9qEh',
  SPYx: 'XsoCS1TfEyfFhfvj8EtZ528L3CaKBDBRqRapnBbDF2W',
  CRCLx: 'XsueG8BtpquVJX9LVLLEGuViXUungE6WmK5YZ3p3bd1',
  AAPLx: 'XsbEhLAtcf6HdfpFZ5xEMdqW8nfAvcsP5bdudRLJzJp',
  GOOGLx: 'XsCPL9dNWBMvFtTmwcCA5v3xWPSMEBCszbQdiLLq6aN',
  AMZNx: 'Xs3eBt7uRfJX8QUs4suhyU8p2M6DoUDrJyWBa8LLZsg',
  QQQx: 'Xs8S1uUs1zvS2p7iwtsG3b6fkhpvmwz4GYU3gWAmWHZ',
  MSTRx: 'XsP7xzNPvEHS1m6qfanPUGjNmdnmsLKEoNAnHjdxxyZ',
}

const res = await fetch(
  `https://api.tokens.xyz/v1/assets/variant-markets?mints=${Object.values(MINTS).join(',')}`,
  { headers: { 'x-api-key': KEY } }
)

if (!res.ok) {
  console.error(`API error ${res.status}. Check your key and its assets:read scope.`)
  process.exit(1)
}

const { variants } = await res.json()
const byMint = new Map((variants ?? []).filter(Boolean).map((v) => [v.mint, v]))

for (const [ticker, mint] of Object.entries(MINTS)) {
  const v = byMint.get(mint)
  if (!v || !v.assetId) {
    console.log(`CHECK  ${ticker}  NOT in registry  ${mint}`)
    continue
  }
  const sym = v.market?.symbol ?? 'no market data'
  const same = sym.toLowerCase() === ticker.toLowerCase()
  console.log(`${same ? 'OK   ' : 'CHECK'}  ${ticker}  asset: ${v.assetId}  symbol: ${sym}`)
}
