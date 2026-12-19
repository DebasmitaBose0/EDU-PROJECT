/**
 * Typed environment configuration separating:
 * 1. Public `NEXT_PUBLIC_*` values (inlined into the client bundle at `next build` time).
 * 2. Server-only runtime values (never exposed to browser JS bundles).
 */

export const publicEnv = {
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? "EDu Cloud Platform",
  appEnv: process.env.NEXT_PUBLIC_APP_ENV ?? "development",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
} as const;

/**
 * Reads server-only runtime metadata.
 * Guarded against accidental client-bundle usage by omitting `NEXT_PUBLIC_`.
 */
export function getServerRuntimeEnv() {
  if (typeof window !== "undefined") {
    throw new Error("getServerRuntimeEnv() must only be called on the server.");
  }

  return {
    nodeEnv: process.env.NODE_ENV ?? "development",
    vercelEnv: process.env.VERCEL_ENV ?? "local",
    region: process.env.VERCEL_REGION ?? "local-dev",
    commitSha: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local",
    hasApiSecret: Boolean(process.env.API_SECRET_TOKEN),
    hasRevalidateSecret: Boolean(process.env.REVALIDATE_SECRET),
    cacheMaxItems: Number.parseInt(process.env.CACHE_MAX_CATALOG_ITEMS ?? "6", 10) || 6,
  };
}
