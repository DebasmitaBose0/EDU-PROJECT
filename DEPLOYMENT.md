# Production Deployment & Optimization Guide

This repository configures a production Next.js 16 application for deployment on Vercel with GitHub Actions CI/CD.

## 1. Configuration Files Overview

### `vercel.json` (Strict JSON — comments documented here)
| Key | Value | Purpose |
| --- | --- | --- |
| `$schema` | `https://openapi.vercel.sh/vercel.json` | Enables IDE schema validation and autocomplete for Vercel settings. |
| `framework` | `"nextjs"` | Instructs Vercel to use its native Next.js Build Output adapter. |
| `installCommand` | `"npm ci"` | Ensures reproducible installs matching `package-lock.json` in CI/Vercel builds. |
| `buildCommand` | `"npm run build"` | Runs the production Next.js Turbopack build. |
| `regions` | `["iad1"]` | Pins Serverless Functions close to US-East origins (`iad1`); compatible with Hobby & Pro plans. |
| `headers` (`/api/catalog`) | `s-maxage=300, stale-while-revalidate=3600` | Caches catalog responses on Vercel Edge POPs for 5 minutes and serves stale payloads for up to 1 hour while refreshing asynchronously. |
| `headers` (`/api/health`) | `no-store, max-age=0` | Guarantees health and smoke probes never receive stale CDN responses. |

### `next.config.ts`
- **`cacheComponents: true` & `partialPrefetching: true`**: Enables Next.js 16 Partial Prerendering (PPR) and `"use cache"` component/function caching while keeping dynamic `<Suspense>` islands request-scoped (`await io()`).
- **`cacheLife` profiles**:
  - `catalog`: `stale: 300`, `revalidate: 3600`, `expire: 86400`
  - `metrics`: `stale: 30`, `revalidate: 60`, `expire: 300`
- **`images`**: Enables AVIF and WebP negotiation with `minimumCacheTTL: 2592000` (30 days).
- **`poweredByHeader: false` & `headers()`**: Removes `X-Powered-By`, enforces HSTS/nosniff/X-Frame-Options/Referrer-Policy/Permissions-Policy, and caches `/public/*.svg` assets.

## 2. Environment Variables Setup

See [`.env.example`](.env.example) for all variables:
- **Public (`NEXT_PUBLIC_*`)**: Inlined into client JS at build time (`NEXT_PUBLIC_APP_NAME`, `NEXT_PUBLIC_APP_ENV`, `NEXT_PUBLIC_SITE_URL`).
- **Server-only**: Never exposed to the browser (`CACHE_MAX_CATALOG_ITEMS`, `REVALIDATE_SECRET`, `API_SECRET_TOKEN`).

In Vercel: **Project Settings -> Environment Variables**, scope variables separately across **Production**, **Preview**, and **Development**.

## 3. GitHub Actions CI/CD Secrets

To enable automated deploys in [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml), set these GitHub repository secrets (`Settings -> Secrets and variables -> Actions`):
- `VERCEL_TOKEN`: Token from Vercel Account Settings -> Tokens
- `VERCEL_ORG_ID`: Organization/User ID from `.vercel/project.json`
- `VERCEL_PROJECT_ID`: Project ID from `.vercel/project.json`
