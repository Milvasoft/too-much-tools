import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * Drop-in replacement for `next/link` that disables RSC prefetch by default.
 *
 * Why: the site ships as a static export (`output: "export"`) and every tool
 * page is a client-rendered shell, so viewport-prefetching the RSC payload buys
 * almost nothing here. Worse, Next.js 16's new segment-prefetch requests 404 on
 * static hosts because the on-disk file names don't match what the router asks
 * for (see vercel/next.js#85374), which spams the network tab. Defaulting
 * `prefetch` to false stops those requests; the JS chunk still loads on click.
 *
 * Callers can opt back in per link by passing `prefetch` explicitly.
 */
export function AppLink(props: ComponentProps<typeof Link>) {
  return <Link prefetch={false} {...props} />;
}
