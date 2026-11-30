// app/data/research.ts
// Startup research data for project pages (Solana "Requests for Startups" #10:
// onchain startup discovery). Keyed by project slug from app/data/projects.ts.
//
// Rules:
// - github.org must be verified. Either the GitHub profile lists the project's
//   own website, or the project's own site/docs link to the GitHub account.
//   verifiedVia records where we confirmed it. Never guess an org.
// - founders and milestones are added only after E approves them. Drafts live in
//   handoff/research/founders-draft.md. Every entry needs a source link.

export type Founder = {
  name: string
  role: string
  background: string
  source: string
}

export type Milestone = {
  date: string // YYYY-MM or YYYY-MM-DD
  label: string
  source: string
}

export type ProjectResearch = {
  github?: { org: string; verifiedVia: string }
  founders?: Founder[]
  milestones?: Milestone[]
}

const gh = (org: string, verifiedVia: string) => ({ github: { org, verifiedVia } })

export const research: Record<string, ProjectResearch> = {
  seeker: gh('solana-mobile', 'GitHub profile lists solanamobile.com'),
  hylo: gh('hylo-so', 'GitHub profile lists hylo.so'),
  'marinade-finance': gh('marinade-finance', 'GitHub profile lists marinade.finance'),
  jupiter: gh('jup-ag', 'GitHub profile lists jup.ag'),
  meteora: gh('MeteoraAg', 'GitHub profile lists meteora.ag'),
  debridge: gh('debridge-finance', 'GitHub profile lists debridge.com'),
  sanctum: gh('igneous-labs', 'sanctum.so links to this GitHub'),
  'kamino-finance': gh('Kamino-Finance', 'GitHub profile lists kamino.com'),
  jito: gh('jito-foundation', 'GitHub profile lists jito.network'),
  phantom: gh('phantom', 'GitHub profile lists phantom.app'),
  solflare: gh('solflare-wallet', 'GitHub profile lists solflare.com'),
  backpack: gh('coral-xyz', 'backpack.app links to this GitHub'),
  'flash-trade': gh('flash-trade', 'GitHub profile lists flash.trade'),
  'magic-eden': gh('magiceden', 'GitHub profile lists magiceden.io'),
  'pyth-network': gh('pyth-network', 'GitHub profile lists pyth.network'),
  'pump-fun': gh('pump-fun', 'GitHub profile lists pump.fun'),
  raydium: gh('raydium-io', 'GitHub profile lists raydium.io'),
  hyperliquid: gh('hyperliquid-dex', 'GitHub profile lists hyperfoundation.org'),
  onre: gh('onre-finance', 'docs.onre.finance links to this GitHub'),
  polymarket: gh('Polymarket', 'GitHub profile lists polymarket.com'),

  // Startup Discovery additions (not in app/data/projects.ts)
  tensor: gh('tensor-foundation', 'GitHub profile lists tensor.foundation'),
  parcl: gh('ParclFinance', 'GitHub profile lists parcl.co'),
  metaplex: gh('metaplex-foundation', 'GitHub profile lists metaplex.foundation'),
  'io-net': gh('ionet-official', 'GitHub profile lists io.net'),
  nosana: gh('nosana-ci', 'GitHub profile lists nosana.com'),
  hivemapper: gh('Hivemapper', 'docs.hivemapper.com links to this GitHub'),
  solayer: gh('solayer-labs', 'GitHub profile lists solayer.org'),
  huma: gh('00labs', 'docs.huma.finance links to this GitHub'),
  sonic: gh('mirrorworld-universe', 'GitHub profile lists sonic.game'),
}

// Curated Startup Discovery list.
// Criteria: Solana native, live token, shipped product, founded around 2021 or later.
// Every token symbol was matched against the Solana Foundation registry
// (api.tokens.xyz/v2/registry) on 2026-11-30. Dropped: Flash Trade and Zeta
// (tokens not in registry), Hylo (no token), Drift (E's call).
export type DiscoveryEntry = {
  slug: string // key into `research`; also a /projects/<slug> page if hasProfile
  name: string
  token: string
  category: string
  summary: string
  website: string
  products: string[]
  hasProfile?: boolean
}

export const discovery: DiscoveryEntry[] = [
  { slug: 'sanctum', name: 'Sanctum', token: 'CLOUD', category: 'Liquid staking', summary: 'Shared liquidity layer for Solana liquid staking tokens.', website: 'https://sanctum.so', products: [], hasProfile: true },
  { slug: 'kamino-finance', name: 'Kamino', token: 'KMNO', category: 'Lending', summary: 'Lending, borrowing, and automated liquidity vaults.', website: 'https://kamino.finance', products: [], hasProfile: true },
  { slug: 'meteora', name: 'Meteora', token: 'MET', category: 'DEX', summary: 'Liquidity pools and token launch infrastructure.', website: 'https://meteora.ag', products: [], hasProfile: true },
  { slug: 'jito', name: 'Jito', token: 'JTO', category: 'Staking and MEV', summary: 'Liquid staking (JitoSOL) and the Jito block engine.', website: 'https://jito.network', products: [], hasProfile: true },
  { slug: 'seeker', name: 'Seeker', token: 'SKR', category: 'Mobile', summary: 'Solana Mobile phone with a built-in wallet and dApp store.', website: 'https://seeker.so', products: [], hasProfile: true },
  { slug: 'tensor', name: 'Tensor', token: 'TNSR', category: 'NFT trading', summary: 'NFT marketplace built for active traders.', website: 'https://tensor.trade', products: ['Tensor marketplace'] },
  { slug: 'parcl', name: 'Parcl', token: 'PRCL', category: 'Real estate markets', summary: 'Trade city level real estate price indexes.', website: 'https://parcl.co', products: ['Parcl exchange'] },
  { slug: 'metaplex', name: 'Metaplex', token: 'MPLX', category: 'Token standards', summary: 'The standards most Solana NFTs and many tokens are built on.', website: 'https://metaplex.com', products: ['Token Metadata', 'Core', 'Bubblegum (compressed NFTs)'] },
  { slug: 'io-net', name: 'io.net', token: 'IO', category: 'AI compute', summary: 'Network that rents out GPUs for AI workloads.', website: 'https://io.net', products: ['GPU cloud'] },
  { slug: 'nosana', name: 'Nosana', token: 'NOS', category: 'AI compute', summary: 'GPU marketplace for running AI models.', website: 'https://nosana.com', products: ['GPU marketplace'] },
  { slug: 'hivemapper', name: 'Hivemapper', token: 'HONEY', category: 'DePIN', summary: 'Street maps built from contributor dashcams.', website: 'https://hivemapper.com', products: ['Hivemapper map', 'Bee dashcam'] },
  { slug: 'solayer', name: 'Solayer', token: 'LAYER', category: 'Restaking', summary: 'Restaking for SOL and related infrastructure.', website: 'https://solayer.org', products: ['sSOL restaking'] },
  { slug: 'huma', name: 'Huma Finance', token: 'HUMA', category: 'Payments finance', summary: 'Onchain financing for payment flows.', website: 'https://huma.finance', products: ['Huma liquidity pools'] },
  { slug: 'sonic', name: 'Sonic SVM', token: 'SONIC', category: 'Gaming chain', summary: 'A chain built on Solana tech, focused on games.', website: 'https://sonic.game', products: ['Sonic SVM chain'] },
  { slug: 'grass', name: 'Grass', token: 'GRASS', category: 'DePIN', summary: 'Users share unused internet bandwidth for rewards.', website: 'https://getgrass.io', products: ['Grass app'] },
  { slug: 'zeus-network', name: 'Zeus Network', token: 'ZEUS', category: 'Bitcoin on Solana', summary: 'Brings Bitcoin liquidity to Solana.', website: 'https://zeusnetwork.xyz', products: [], hasProfile: true },
]
