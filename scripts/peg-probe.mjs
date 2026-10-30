// scripts/peg-probe.mjs
// Prints the RAW peg health response for USDC so the real field names can be seen.
// Run:  node --env-file=.env.local scripts/peg-probe.mjs
const KEY = process.env.TOKENS_API_KEY
if (!KEY) { console.error('Set TOKENS_API_KEY in .env.local'); process.exit(1) }

const USDC = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'
const base = 'https://api.tokens.xyz/v1'

const calls = [
  `/assets/usd/risk-summary?mint=${USDC}`,
  `/assets/usd?include=stablecoinHealth&mint=${USDC}`,
]

for (const path of calls) {
  console.log(`\n=== GET ${path}`)
  const res = await fetch(base + path, { headers: { 'x-api-key': KEY } })
  console.log(`status ${res.status}`)
  const text = await res.text()
  console.log(text.slice(0, 3500))
}
