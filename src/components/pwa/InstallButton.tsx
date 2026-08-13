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

export function InstallButton() {
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [progress, setProgress] = useState(0);
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    setVisible(ENABLED && "serviceWorker" in navigator);
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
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
