import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { getToolIds } from "@/lib/registry";

// Required so the sitemap is emitted as a static file under `output: export`.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...getToolIds().map((id) => ({
      url: `${SITE.url}/tools/${id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
