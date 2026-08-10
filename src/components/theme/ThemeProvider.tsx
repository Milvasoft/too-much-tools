"use client";

import { useEffect } from "react";
import { usePreference } from "@/lib/preferences/hooks";
import type { ThemePreference } from "@/lib/preferences/store";

function resolve(theme: ThemePreference): "light" | "dark" {
  if (theme === "system") {
    if (typeof window === "undefined") return "light";
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return theme;
}

/**
 * Applies the resolved theme to <html data-theme>. The initial paint is handled
 * by `themeScript` (below) to avoid a flash; this keeps it in sync afterwards
 * and reacts to system changes when the preference is "system".
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme] = usePreference("theme");

  useEffect(() => {
    const apply = () =>
      document.documentElement.setAttribute("data-theme", resolve(theme));
    apply();

    if (theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme]);

  return <>{children}</>;
}

/**
 * Runs before hydration to set the correct theme on first paint. Kept tiny and
 * dependency-free; reads the same storage key the preference store uses.
 */
export const themeScript = `
(function(){
  try {
    var raw = localStorage.getItem("tmt.preferences.v1");
    var theme = raw ? (JSON.parse(raw).theme || "system") : "system";
    var dark = theme === "dark" || (theme === "system" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();
`;
