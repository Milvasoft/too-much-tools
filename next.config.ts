import type { NextConfig } from "next";

// The app is 100% client-side (no server logic), so it can be exported as a
// fully static site — ideal for Cloudflare Pages / static assets with no Worker
// size limit. `STATIC_EXPORT=true pnpm build` produces `out/`.
// The default build stays `standalone` for `docker run` / `next start`.
const staticExport = process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: staticExport ? "export" : "standalone",
  // Static export has no image-optimization server; we only ship one small logo.
  images: { unoptimized: true },
  // Privacy posture: no telemetry-heavy features, no remote images.
  poweredByHeader: false,
};

export default nextConfig;
