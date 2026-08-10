"use client";

import { useEffect } from "react";

/**
 * Registers the service worker so local tools keep working offline once the app
 * has been visited. Registration is skipped in development to avoid caching
 * surprises during hot reloads.
 */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;

    const register = () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Non-fatal: the app still works online without the SW.
      });
    };

    window.addEventListener("load", register);
    return () => window.removeEventListener("load", register);
  }, []);

  return null;
}
