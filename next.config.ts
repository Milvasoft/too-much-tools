import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Produces a minimal standalone server bundle for `docker run`.
  output: "standalone",
  // Privacy posture: no telemetry-heavy features, no remote images.
  poweredByHeader: false,
};

export default nextConfig;
