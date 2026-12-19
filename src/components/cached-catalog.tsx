import { cacheLife, cacheTag } from "next/cache";
import { getCachedCatalog } from "@/lib/catalog";

/**
 * Server Component cached via Next.js 16 `"use cache"` directive.
 * Included in the route's prerendered static shell (PPR) and revalidated on the `catalog` profile.
 */
export async function CachedCatalog() {
  "use cache";
  cacheLife("catalog");
  cacheTag("catalog");

  const { modules, generatedAt, cacheProfile } = await getCachedCatalog();

  return (
    <section aria-labelledby="catalog-heading" className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="catalog-heading"
            className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            Production Architecture Modules
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Rendered inside a <code className="font-mono text-xs">&quot;use cache&quot;</code>{" "}
            component ({cacheProfile})
          </p>
        </div>
        <span className="inline-flex items-center rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          Cached snapshot: {generatedAt}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 shadow-xs transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  {item.track}
                </span>
                <span className="font-mono text-xs text-zinc-400">{item.id}</span>
              </div>
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.summary}
              </p>
            </div>
            <div className="mt-4 border-t border-zinc-100 pt-3 dark:border-zinc-800">
              <p className="font-mono text-xs text-zinc-800 dark:text-zinc-200">
                {item.cacheStrategy}
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{item.ttlSummary}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
