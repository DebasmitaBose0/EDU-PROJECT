"use client";

import { useState } from "react";

interface ProbeResult {
  endpoint: string;
  status: number;
  durationMs: number;
  cacheControl: string | null;
  cdnCacheControl: string | null;
  cacheStrategy: string | null;
  vercelCache: string | null;
  body: unknown;
}

export function CacheProbe() {
  const [loading, setLoading] = useState<string | null>(null);
  const [result, setResult] = useState<ProbeResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function runProbe(endpoint: string) {
    setLoading(endpoint);
    setError(null);
    const start = performance.now();

    try {
      const response = await fetch(endpoint, { method: "GET" });
      const durationMs = Math.round(performance.now() - start);
      const body: unknown = await response.json();

      setResult({
        endpoint,
        status: response.status,
        durationMs,
        cacheControl: response.headers.get("cache-control"),
        cdnCacheControl: response.headers.get("cdn-cache-control"),
        cacheStrategy: response.headers.get("x-cache-strategy"),
        vercelCache: response.headers.get("x-vercel-cache"),
        body,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to query endpoint");
    } finally {
      setLoading(null);
    }
  }

  return (
    <section
      aria-labelledby="probe-heading"
      className="rounded-xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="probe-heading"
            className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
          >
            Live Endpoint &amp; Cache Header Probe
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Verify zero-cache health checks vs. CDN{" "}
            <code className="font-mono text-xs">stale-while-revalidate</code> caching in real time.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => runProbe("/api/health")}
            disabled={loading !== null}
            className="cursor-pointer rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            {loading === "/api/health" ? "Checking..." : "GET /api/health (no-store)"}
          </button>
          <button
            type="button"
            onClick={() => runProbe("/api/catalog")}
            disabled={loading !== null}
            className="cursor-pointer rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            {loading === "/api/catalog" ? "Fetching..." : "GET /api/catalog (CDN SWR)"}
          </button>
        </div>
      </div>

      {error && (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-5 space-y-3 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded bg-emerald-600 px-2 py-0.5 font-mono font-semibold text-white">
              HTTP {result.status}
            </span>
            <span className="font-mono text-zinc-700 dark:text-zinc-300">{result.endpoint}</span>
            <span className="text-zinc-500 dark:text-zinc-400">{result.durationMs} ms</span>
            {result.vercelCache && (
              <span className="rounded border border-zinc-300 px-2 py-0.5 font-mono text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
                x-vercel-cache: {result.vercelCache}
              </span>
            )}
          </div>

          <div className="grid gap-2 text-xs sm:grid-cols-2">
            <div className="rounded bg-white p-2.5 font-mono dark:bg-zinc-950">
              <span className="block text-[11px] text-zinc-500">Cache-Control</span>
              <span className="text-zinc-900 dark:text-zinc-100">
                {result.cacheControl ?? "—"}
              </span>
            </div>
            <div className="rounded bg-white p-2.5 font-mono dark:bg-zinc-950">
              <span className="block text-[11px] text-zinc-500">
                CDN-Cache-Control / X-Cache-Strategy
              </span>
              <span className="text-zinc-900 dark:text-zinc-100">
                {result.cdnCacheControl ?? result.cacheStrategy ?? "—"}
              </span>
            </div>
          </div>

          <pre className="max-h-56 overflow-auto rounded bg-zinc-950 p-3 font-mono text-xs text-zinc-100 dark:bg-black">
            {JSON.stringify(result.body, null, 2)}
          </pre>
        </div>
      )}
    </section>
  );
}
