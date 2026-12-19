import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { publicEnv } from "@/lib/env";

/**
 * Statically prerendered sitemap using Next.js 16 `"use cache"` + `cacheLife("days")`.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("days");

  return [
    {
      url: publicEnv.siteUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];
}
