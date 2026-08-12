"use client";

import { usePreference } from "@/lib/preferences/hooks";
import type { ThemePreference } from "@/lib/preferences/store";

const ORDER: ThemePreference[] = ["light", "dark", "system"];
const LABEL: Record<ThemePreference, string> = {
  light: "Light",
  dark: "Dark",
  system: "System",
};
const ICON: Record<ThemePreference, string> = {
  light: "☼",
  dark: "☾",
  system: "◐",
};

export function ThemeToggle() {
  const [theme, setTheme] = usePreference("theme");

  const cycle = () => {
    const idx = ORDER.indexOf(theme);
    setTheme(ORDER[(idx + 1) % ORDER.length]);
  };

  return (
    <button
      type="button"
      onClick={cycle}
      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-foreground-muted transition-colors hover:bg-surface-secondary hover:text-foreground"
      aria-label={`Theme: ${LABEL[theme]}. Click to change.`}
      title={`Theme: ${LABEL[theme]}`}
    >
      <span aria-hidden className="text-base leading-none">
        {ICON[theme]}
      </span>
    </button>
  );
}
