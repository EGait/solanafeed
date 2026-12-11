// app/lib/feed.ts
// Grounds the bot in your site's real data. News is pulled live from /api/news
// (merged with your own articles, like NewsFeed.tsx). Everything else comes from
// your hand-maintained data files, each as its own labeled section.
//
// ── CHECK THESE IMPORT PATHS ──────────────────────────────────────────────────
// They assume each file sits in app/data/ with the export name shown. If any
// filename differs in your project, fix just that one line.
import { ownArticles } from "../data/ownArticles";
import { lsts } from "../data/lsts";
import { stablecoins } from "../data/stablecoins";
import { projects } from "../data/projects";
import { tokenizedStocks } from "../data/rwas";
import { guides } from "../data/guides";
import { fetchTopVolumePools } from "./geckoterminal";
import { tokensGet } from "./tokens";
import { getRotation, headline } from "./rotation";
import { quadrantOf } from "./rotation-math";
// ──────────────────────────────────────────────────────────────────────────────

const NEWS_ITEMS = 15;
type NewsItem = { title?: string; link?: string; date?: string; summary?: string; own?: boolean };
const CACHE_MS = 5 * 60 * 1000;

let cache: { at: number; text: string } | null = null;

const trim = (s?: string, n = 110) =>
  s ? (s.length > n ? s.slice(0, n).trimEnd() + "…" : s) : "";

function fmtDate(d?: string): string {
  if (!d) return "";
  const date = new Date(d);
  return isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

function section(title: string, lines: string[], footer?: string): string {
  if (!lines.length) return "";
  return `## ${title}\n${lines.join("\n")}${footer ? `\n${footer}` : ""}\n`;
}

// ── Static sections (built once — these don't change at runtime) ──────────────
const LST_SECTION = section(
  "Liquid Staking Tokens (LSTs)",
  lsts.slice(0, 12).map((x, i) => {
    const sym = x.symbol && x.symbol !== x.name ? ` (${x.symbol})` : "";
    return `${i + 1}. ${x.name}${sym} — ${x.apy ?? "?"} APY, ${x.tvl ?? "?"} TVL. ${trim(x.description, 90)}`;
  }),
  "(Full comparison at /lsts)"
);

const STABLE_SECTION = section(
  "Stablecoins",
  stablecoins.slice(0, 12).map((x, i) => {
    const sym = x.symbol && x.symbol !== x.name ? ` (${x.symbol})` : "";
    const issuer = x.issuer ? `${x.issuer}, ` : "";
    const peg = x.peg ? `peg ${x.peg}${x.pegStatus ? ` (${x.pegStatus})` : ""}, ` : "";
    return `${i + 1}. ${x.name}${sym} — ${issuer}${peg}${x.tvl ?? "?"} TVL. ${trim(x.description, 80)}`;
  }),
  "(Full list at /stablecoins)"
);

const RWA_SECTION = section(
  "Tokenized Stocks / RWAs (xStocks)",
  tokenizedStocks.slice(0, 20).map((x, i) => `${i + 1}. ${x.ticker} — ${x.name}${x.underlying ? ` (${x.underlying})` : ""}`),
  "(Full list at /rwas)"
);

const PROJECT_SECTION = section(
  "Projects Directory",
  projects.slice(0, 18).map((x, i) => `${i + 1}. ${x.name} — ${trim(x.description, 120)}`),
  "(Browse all at /projects)"
);

const GUIDE_SECTION = section(
  "Learn Guides",
  guides.slice(0, 12).map((x, i) => `${i + 1}. ${x.title}${x.level ? ` (${x.level})` : ""} — ${x.link ?? ""}`),
  "(All guides at /learn)"
);

const STATIC_SECTIONS = [LST_SECTION, STABLE_SECTION, RWA_SECTION, PROJECT_SECTION, GUIDE_SECTION]
  .filter(Boolean)
  .join("\n");

// ── Live token volume section (fetched fresh each cache cycle via GeckoTerminal) ─
async function tokenVolumeSection(): Promise<string> {
  let pools: Awaited<ReturnType<typeof fetchTopVolumePools>> = [];
  try {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 4000); // give up after 4s
    pools = await fetchTopVolumePools(10);
    clearTimeout(t);
  } catch {
    // GeckoTerminal unreachable or slow — omit this section rather than block the reply
    return "";
  }

  if (pools.length === 0) return "";

  const lines = pools.map((p, i) => {
    const chg = p.priceChange.h24 >= 0 ? `+${p.priceChange.h24.toFixed(1)}%` : `${p.priceChange.h24.toFixed(1)}%`;
    return `${i + 1}. ${p.baseSymbol}/${p.quoteSymbol} on ${p.dex} — 24h vol $${(p.volume.h24 / 1000).toFixed(0)}K, 24h change ${chg}, liquidity $${(p.liquidityUsd / 1000).toFixed(0)}K`;
  });

  return section(
    "Live Top Solana Tokens by 24h Volume (via GeckoTerminal, updates every few minutes)",
    lines,
    "(Full live table with 1H/6H/24H toggle at the top of the homepage)"
  );
}

// ── Live RWA registry section (Solana Foundation Tokens registry) ─────────────
type RegistryItem = {
  symbol: string;
  name: string | null;
  category: string | null;
  alliumValueUsd: number | null;
  rwaValueUsd: number | null;
};

async function registrySection(): Promise<string> {
  try {
    const data = await tokensGet<{ items?: RegistryItem[] }>("/registry?group=RWA&limit=5000", 600, "v2");
    const items = data.items ?? [];
    if (items.length === 0) return "";

    const val = (i: RegistryItem) => i.alliumValueUsd ?? i.rwaValueUsd ?? 0;
    const fmt = (n: number) =>
      n >= 1e9 ? `$${(n / 1e9).toFixed(2)}B` : n >= 1e6 ? `$${(n / 1e6).toFixed(1)}M` : `$${(n / 1e3).toFixed(0)}K`;

    const total = items.reduce((sum, i) => sum + val(i), 0);
    const top = [...items].sort((a, b) => val(b) - val(a)).slice(0, 10);

    const lines = [
      `Total: ${fmt(total)} across ${items.length} registered assets, not counting stablecoins.`,
      ...top.map(
        (x, i) =>
          `${i + 1}. ${x.symbol}${x.name ? ` (${x.name})` : ""}, ${x.category ?? "RWA"}, ${fmt(val(x))} on Solana`
      ),
    ];

    return section(
      "Solana RWA Registry (Solana Foundation Tokens registry, values from Allium and RWA.xyz)",
      lines,
      "(Search and details at /rwas)"
    );
  } catch {
    // key missing or API unreachable, omit the section rather than block the reply
    return "";
  }
}

// ── News section (live — fetched from /api/news, merged with your own) ────────
async function newsSection(baseUrl: string): Promise<string> {
  let fetched: NewsItem[] = [];
  try {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 4000); // give up after 4s
    const res = await fetch(`${baseUrl}/api/news`, {
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(t);
    if (res.ok) {
      const data = await res.json();
      fetched = Array.isArray(data.articles) ? data.articles : [];
    }
  } catch {
    // timed out or failed — fall back to your own articles + static data
  }

  const combined: NewsItem[] = [...ownArticles, ...fetched].slice(0, NEWS_ITEMS);
  const lines = combined.map((a, i) => {
    const src = a.own ? "SolanaFeed" : "Cointelegraph";
    const day = fmtDate(a.date);
    const meta = day ? ` — ${src} (${day})` : ` — ${src}`;
    const sum = a.summary ? `\n   ${trim(a.summary, 140)}` : "";
    const link = a.link ? `\n   ${a.link}` : "";
    return `${i + 1}. ${a.title ?? "Untitled"}${meta}${sum}${link}`;
  });

  return section("Latest News (most recent first)", lines, "(Full feed at /news)");
}

// ── Sector rotation section (CoinGecko API, same 24h cache as /rotation) ──────
async function rotationSection(): Promise<string> {
  try {
    const r = await getRotation();
    if ("error" in r) return "";
    const week = r.weeks[r.weeks.length - 1];
    const q = r.quadrant[r.quadrant.length - 1];
    const signed = (n: number) => `${n >= 0 ? "+" : ""}${n.toFixed(1)}`;
    const rows = [...r.rows].sort((a, b) => b.shareNow - a.shareNow);
    const lines = [
      `Week ending ${week.end}. ${headline(r)}`,
      ...rows.map((row) => {
        const p = q?.points[row.id];
        return `${row.name}: ${(row.shareNow * 100).toFixed(1)}% share, ${signed(row.change1w)} pts in 1 week, ${signed(
          row.change4w
        )} pts in 4 weeks${p ? `, quadrant ${quadrantOf(p)}` : ""}`;
      }),
      "Share = sector market cap / total of these 7 sectors (SOL and stablecoins excluded). Top 15 Solana-native coins per sector; tokenized stocks count only their Solana part.",
    ];
    return section("Solana Sector Rotation (CoinGecko API data, weekly)", lines, "(Charts and method at /rotation)");
  } catch {
    return "";
  }
}

export async function getFeedContext(baseUrl: string): Promise<string> {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.text;

  const [news, liveVolume, registry, rotation] = await Promise.all([
    newsSection(baseUrl),
    tokenVolumeSection(),
    registrySection(),
    rotationSection(),
  ]);
  const text = [news, liveVolume, registry, rotation, STATIC_SECTIONS].filter(Boolean).join("\n");

  cache = { at: Date.now(), text };
  return text;
}