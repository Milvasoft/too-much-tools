import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Required so robots.txt is emitted as a static file under `output: export`.
export const dynamic = "force-static";

/**
 * Generated rather than kept in `public/`, so a self-hosted instance points at
 * its own sitemap (`NEXT_PUBLIC_SITE_URL`) instead of advertising toomuch.tools.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
