import { cacheLife, cacheTag } from "next/cache";

export interface CourseModule {
  id: string;
  slug: string;
  title: string;
  track: "Cloud Architecture" | "Edge Caching" | "CI/CD Pipelines" | "Observability";
  cacheStrategy: string;
  ttlSummary: string;
  summary: string;
}

const MODULES: CourseModule[] = [
  {
    id: "mod-01",
    slug: "ppr-cache-components",
    title: "Next.js 16 Cache Components & PPR",
    track: "Edge Caching",
    cacheStrategy: '"use cache" + cacheLife("catalog")',
    ttlSummary: "5m stale / 1h revalidate / 24h expire",
    summary:
      "Prerenders the static shell at build time while streaming dynamic <Suspense> islands at request time.",
  },
  {
    id: "mod-02",
    slug: "cdn-stale-while-revalidate",
    title: "CDN Stale-While-Revalidate Headers",
    track: "Edge Caching",
    cacheStrategy: "s-maxage=300, stale-while-revalidate=3600",
    ttlSummary: "5m edge fresh / 1h async refresh",
    summary:
      "Serves instant cached responses from global Edge POPs while refreshing origin payloads asynchronously.",
  },
  {
    id: "mod-03",
    slug: "github-actions-prebuilt",
    title: "GitHub Actions CI + Prebuilt Deploys",
    track: "CI/CD Pipelines",
    cacheStrategy: "actions/cache (.next/cache) + npm cache",
    ttlSummary: "Lint + Typecheck + Build gate",
    summary:
      "Runs deterministic `npm ci`, ESLint, `tsc --noEmit`, and `vercel build --prod` before promoting to production.",
  },
  {
    id: "mod-04",
    slug: "env-isolation",
    title: "Environment Variable Isolation",
    track: "Cloud Architecture",
    cacheStrategy: "NEXT_PUBLIC_* build-time vs runtime secrets",
    ttlSummary: "Per-environment (Prod / Preview / Dev)",
    summary:
      "Separates client-inlined public config from server-only tokens stored in Vercel Project Environment Settings.",
  },
  {
    id: "mod-05",
    slug: "immutable-assets-images",
    title: "Immutable Assets & AVIF/WebP Images",
    track: "Edge Caching",
    cacheStrategy: "1y immutable /_next/static + 30d Image TTL",
    ttlSummary: "31536000s static / 2592000s images",
    summary:
      "Optimizes static JS/CSS bundles with SHA content hashes and negotiates AVIF/WebP image compression at the edge.",
  },
  {
    id: "mod-06",
    slug: "health-probes-observability",
    title: "Zero-Cache Health & Smoke Probes",
    track: "Observability",
    cacheStrategy: "Cache-Control: no-store, max-age=0",
    ttlSummary: "Uncached origin telemetry",
    summary:
      "Provides deterministic post-deploy CI smoke verification via `/api/health` without stale CDN interference.",
  },
];

/**
 * Server-cached catalog reader using Next.js 16 `"use cache"` directive.
 * Tagged with `"catalog"` so on-demand revalidation via `revalidateTag("catalog")`
 * can invalidate entries immediately when content updates.
 */
export async function getCachedCatalog(limit = 6): Promise<{
  modules: CourseModule[];
  generatedAt: string;
  cacheProfile: string;
}> {
  "use cache";
  // Apply the custom `catalog` profile defined in `next.config.ts`.
  cacheLife("catalog");
  cacheTag("catalog");

  const safeLimit = Math.max(1, Math.min(limit, MODULES.length));

  return {
    modules: MODULES.slice(0, safeLimit),
    // Captured inside the `"use cache"` boundary so we can inspect when the cache entry was generated.
    generatedAt: new Date().toISOString(),
    cacheProfile: "catalog (stale: 300s, revalidate: 3600s, expire: 86400s)",
  };
}
