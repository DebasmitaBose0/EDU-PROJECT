# EDu Cloud Platform (Next.js 16 Production Deployment)

A production-ready Next.js 16 App Router application configured for Vercel deployment with Cache Components (`"use cache"` + Partial Prerendering), edge CDN caching (`stale-while-revalidate`), isolated environment variables, security headers, and a GitHub Actions CI/CD pipeline.

## Key Files

- [`next.config.ts`](next.config.ts) — Enables `cacheComponents`, `partialPrefetching`, custom `cacheLife` profiles (`catalog`, `metrics`), AVIF/WebP image optimization, `poweredByHeader: false`, and HTTP security/asset headers.
- [`vercel.json`](vercel.json) — Configures Vercel build settings (`npm ci` / `npm run build`), `iad1` function region, and edge CDN `Cache-Control` / `CDN-Cache-Control` headers.
- [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml) — Runs ESLint, `next typegen && tsc --noEmit`, and `next build` with `.next/cache` caching, then deploys Previews on PRs and Production on `main` pushes with a `/api/health` smoke test.
- [`.env.example`](.env.example) & [`src/lib/env.ts`](src/lib/env.ts) — Separates client-inlined `NEXT_PUBLIC_*` settings from server-only runtime secrets.
- [`DEPLOYMENT.md`](DEPLOYMENT.md) — Detailed reference explaining each setting and optimization.

## Local Verification

```bash
cp .env.example .env.local
npm ci
npm run lint
npm run typecheck
npm run build
npm run start
```
