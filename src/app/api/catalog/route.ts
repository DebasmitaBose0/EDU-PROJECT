import { io } from "next/cache";
import { NextResponse } from "next/server";
import { getCachedCatalog } from "@/lib/catalog";
import { getServerRuntimeEnv } from "@/lib/env";

/**
 * Cached catalog API Route Handler combining:
 * 1. Server-side `"use cache"` data caching via `getCachedCatalog()` (`catalog` cacheLife profile).
 * 2. Edge CDN Stale-While-Revalidate headers (`s-maxage=300, stale-while-revalidate=3600`).
 */
export async function GET() {
  // Exclude handler wrapper from static prerendering so edge/runtime region info is accurate on cache fill,
  // while `getCachedCatalog()` itself remains cached server-side via `"use cache"`.
  await io();

  const { cacheMaxItems, region, vercelEnv } = getServerRuntimeEnv();
  const catalog = await getCachedCatalog(cacheMaxItems);

  return NextResponse.json(
    {
      ...catalog,
      servedByRegion: region,
      environment: vercelEnv,
    },
    {
      status: 200,
      headers: {
        // Browser skips caching (max-age=0) while CDN caches for 5m and serves stale up to 1h during refresh.
        "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=3600",
        "CDN-Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
        "Vercel-CDN-Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
        "X-Cache-Strategy": "use-cache+cdn-swr",
      },
    }
  );
}
