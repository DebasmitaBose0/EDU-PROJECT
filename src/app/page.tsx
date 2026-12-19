import Image from "next/image";
import { Suspense } from "react";
import { CacheProbe } from "@/components/cache-probe";
import { CachedCatalog } from "@/components/cached-catalog";
import { LiveRuntimeStatus } from "@/components/live-runtime-status";
import { publicEnv } from "@/lib/env";

function RuntimeSkeleton() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5" aria-busy="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          className="h-16 animate-pulse rounded-lg border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900"
        />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col font-sans">
      <header className="border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Image
              className="h-5 w-auto dark:invert"
              src="/next.svg"
              alt="Next.js logo"
              width={90}
              height={18}
              priority
            />
            <span className="text-zinc-300 dark:text-zinc-700">/</span>
            <span className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              {publicEnv.appName}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            env: {publicEnv.appEnv}
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-6 py-10">
        <section className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <Image
              className="h-3 w-3 dark:invert"
              src="/vercel.svg"
              alt="Vercel mark"
              width={12}
              height={10}
            />
            <span>Production Deployment • Next.js 16 + Vercel Edge + GitHub Actions</span>
          </div>

          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
            Configured for Production Delivery, Edge Caching &amp; Automated CI/CD
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            This application combines Next.js 16 Partial Prerendering with{" "}
            <code className="rounded bg-zinc-200/70 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">
              &quot;use cache&quot;
            </code>
            , CDN{" "}
            <code className="rounded bg-zinc-200/70 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">
              stale-while-revalidate
            </code>{" "}
            headers, strict security headers, and automated GitHub Actions verification.
          </p>
        </section>

        <section
          aria-labelledby="runtime-heading"
          className="space-y-3 rounded-xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h2
              id="runtime-heading"
              className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
            >
              Live Server Runtime Telemetry
            </h2>
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              Streamed inside &lt;Suspense&gt; via await io()
            </span>
          </div>
          <Suspense fallback={<RuntimeSkeleton />}>
            <LiveRuntimeStatus />
          </Suspense>
        </section>

        <CachedCatalog />

        <CacheProbe />
      </main>

      <footer className="border-t border-zinc-200 bg-white py-6 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-2 px-6 sm:flex-row sm:items-center">
          <span>
            Canonical origin: <code className="font-mono">{publicEnv.siteUrl}</code>
          </span>
          <span>
            Endpoints:{" "}
            <a href="/api/health" className="underline hover:text-zinc-800 dark:hover:text-zinc-200">
              /api/health
            </a>{" "}
            ·{" "}
            <a href="/api/catalog" className="underline hover:text-zinc-800 dark:hover:text-zinc-200">
              /api/catalog
            </a>{" "}
            ·{" "}
            <a href="/sitemap.xml" className="underline hover:text-zinc-800 dark:hover:text-zinc-200">
              /sitemap.xml
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
