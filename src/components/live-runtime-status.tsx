import { io } from "next/cache";
import { getServerRuntimeEnv } from "@/lib/env";

/**
 * Dynamic request-time Server Component wrapped in `<Suspense>` on the home page.
 * Calling `await io()` excludes this island from the static PPR shell so each request
 * streams fresh runtime metadata without blocking initial HTML delivery.
 */
export async function LiveRuntimeStatus() {
  await io();

  const runtime = getServerRuntimeEnv();
  const renderedAt = new Date().toISOString();

  const items = [
    { label: "Vercel Runtime", value: runtime.vercelEnv },
    { label: "Edge / Function Region", value: runtime.region },
    { label: "Commit SHA", value: runtime.commitSha },
    {
      label: "Revalidation Secret",
      value: runtime.hasRevalidateSecret ? "Configured (server-only)" : "Not set",
    },
    { label: "Streamed At (UTC)", value: renderedAt },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-900/60"
        >
          <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{item.label}</dt>
          <dd className="mt-1 truncate font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
            {item.value}
          </dd>
        </div>
      ))}
    </div>
  );
}
