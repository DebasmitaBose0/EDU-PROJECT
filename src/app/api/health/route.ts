import { connection, NextResponse } from "next/server";
import { getServerRuntimeEnv, publicEnv } from "@/lib/env";

/**
 * Uncached production health endpoint for CI/CD post-deploy smoke checks and uptime monitors.
 * Calls `await connection()` so Next.js 16 Cache Components executes this handler per request
 * instead of prerendering a static build-time response.
 */
export async function GET() {
  await connection();
  const runtime = getServerRuntimeEnv();

  return NextResponse.json(
    {
      status: "ok",
      app: publicEnv.appName,
      environment: runtime.vercelEnv,
      region: runtime.region,
      commitSha: runtime.commitSha,
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store, max-age=0",
        "CDN-Cache-Control": "no-store",
      },
    }
  );
}
