import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

/**
 * Authenticated on-demand cache invalidation endpoint.
 * Call with header `x-revalidate-secret: <REVALIDATE_SECRET>` to purge the `"catalog"` tag
 * using stale-while-revalidate (`profile = "max"` per Next.js 16 `revalidateTag` API).
 */
export async function POST(request: NextRequest) {
  const configuredSecret = process.env.REVALIDATE_SECRET;
  const providedSecret = request.headers.get("x-revalidate-secret");

  if (!configuredSecret || providedSecret !== configuredSecret) {
    return NextResponse.json(
      { error: "Unauthorized revalidation request" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const tag = request.nextUrl.searchParams.get("tag") ?? "catalog";
  revalidateTag(tag, "max");

  return NextResponse.json(
    { revalidated: true, tag, timestamp: new Date().toISOString() },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
}
