"use client";

import { useEffect, useState } from "react";
import { getAllEntries, getToolIds } from "@/lib/registry";
import { CATEGORIES } from "@/lib/tool-sdk";
import { DownloadIcon } from "@/components/layout/icons";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

type Status = "idle" | "working" | "ready";

/** Same-origin page routes (HTML) to make available offline. */
function pageRoutes(): string[] {
  const tools = getToolIds().map((id) => `/tools/${id}`);
  const categories = CATEGORIES.map((c) => `/tools/category/${c.id}`);
  return ["/", ...tools, ...categories];
}

/** Run tasks with limited concurrency, reporting progress. */
async function mapLimit<T>(
  items: T[],
  limit: number,
  fn: (item: T) => Promise<void>,
): Promise<void> {
  let i = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) || 1 }, async () => {
    while (i < items.length) {
      const idx = i++;
      await fn(items[idx]);
    }
  });
  await Promise.all(workers);
}

// Offline caching only makes sense against the built app (the service worker is
// not registered in dev, and dev chunks change on every reload).
const ENABLED = process.env.NODE_ENV === "production";

/**
 * Whether the app already looks cached for offline use. The source of truth is
 * the service worker's page cache (named `${VERSION}-pages`), so this stays
 * correct across refreshes and self-corrects if the cache is cleared or the SW
 * version bumps (which wipes the old cache). We treat it as "installed" only if
 * most of the routes are present, so ordinary browsing (which caches a handful
 * of visited pages) doesn't trip it.
 */
async function isOfflineReady(totalRoutes: number): Promise<boolean> {
  if (typeof caches === "undefined") return false;
  try {
    const names = await caches.keys();
    const pageCache = names.find((n) => n.endsWith("-pages"));
    if (!pageCache) return false;
    const cache = await caches.open(pageCache);
    const keys = await cache.keys();
    return keys.length >= Math.max(1, Math.floor(totalRoutes * 0.9));
  } catch {
    return false;
  }
}

export function InstallButton() {
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [progress, setProgress] = useState(0);
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const enabled = ENABLED && "serviceWorker" in navigator;
    setVisible(enabled);

    let cancelled = false;
    // If the app was already cached in a previous session, reflect that on load
    // instead of resetting to "Install for offline" on every refresh.
    if (enabled) {
      isOfflineReady(pageRoutes().length).then((ready) => {
        if (ready && !cancelled) setStatus("ready");
      });
    }

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => {
      cancelled = true;
      window.removeEventListener("beforeinstallprompt", onPrompt);
    };
  }, []);

  if (!visible) return null;

  const run = async () => {
    if (status === "working") return;
    setStatus("working");
    setProgress(0);

    // Make sure the service worker is active and controlling the page, so the
    // fetches below are intercepted and cached.
    await navigator.serviceWorker.ready.catch(() => null);

    const entries = getAllEntries();
    const routes = pageRoutes();
    let done = 0;
    const tick = () => setProgress(Math.round((++done / entries.length) * 95));

    // 1) Import every tool's (lazily-loaded) component + its libraries, so all
    //    those JS chunks get fetched — and cached by the service worker.
    await mapLimit(entries, 6, async (entry) => {
      await entry.load().catch(() => {});
      tick();
    });

    // 2) Ask the service worker to cache every page's HTML directly (cache.add,
    //    so it works even if this page isn't controlled yet).
    const target =
      (await navigator.serviceWorker.ready.then((r) => r.active).catch(() => null)) ??
      navigator.serviceWorker.controller;
    if (target) {
      await new Promise<void>((resolve) => {
        const channel = new MessageChannel();
        channel.port1.onmessage = () => resolve();
        target.postMessage({ type: "CACHE_URLS", urls: routes }, [channel.port2]);
        setTimeout(resolve, 20000);
      });
    }
    setProgress(100);

    // 3) Offer to install the app itself, if the browser supports it.
    if (installEvent) {
      await installEvent.prompt().catch(() => {});
      setInstallEvent(null);
    }

    setStatus("ready");
  };

  const label =
    status === "working"
      ? `Caching… ${progress}%`
      : status === "ready"
        ? "Offline ready ✓"
        : "Install for offline";

  return (
    <button
      type="button"
      onClick={run}
      disabled={status === "working"}
      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium text-foreground-muted transition-colors hover:bg-surface-secondary hover:text-foreground disabled:opacity-70"
      title="Download every tool so the app works offline"
    >
      <DownloadIcon className="h-4 w-4" />
      <span className="max-sm:hidden">{label}</span>
    </button>
  );
}
