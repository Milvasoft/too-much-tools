"use client";

import { useCallback, useEffect, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { describeKeyEvent, type KeyInfo } from "./logic";

export default function KeycodeInfoTool(_: ToolComponentProps) {
  void _;
  const [info, setInfo] = useState<KeyInfo | null>(null);

  const onKeyDown = useCallback((e: KeyboardEvent) => {
    // Don't hijack refresh/devtools/tab etc.
    if (["F5", "F12", "Tab"].includes(e.key)) return;
    e.preventDefault();
    setInfo(describeKeyEvent(e));
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onKeyDown]);

  const rows: [string, string][] = info
    ? [
        ["event.key", info.key],
        ["event.code", info.code],
        ["event.keyCode", String(info.keyCode)],
        ["event.which", String(info.which)],
        ["location", `${info.location} (${info.locationName})`],
        ["modifiers", info.modifiers.length ? info.modifiers.join(" + ") : "none"],
      ]
    : [];

  return (
    <div className="max-w-xl space-y-4">
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-surface-secondary px-6 py-10 text-center">
        {info ? (
          <>
            <span className="font-mono text-5xl font-semibold text-foreground">
              {info.keyCode}
            </span>
            <span className="mt-2 font-mono text-sm text-foreground-muted">
              {info.code}
            </span>
          </>
        ) : (
          <span className="text-sm text-foreground-muted">
            Press any key (this panel must be focused / the page active)…
          </span>
        )}
      </div>

      {info && (
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="group flex items-center gap-3 border-b border-border/60 px-3 py-2 last:border-0"
            >
              <span className="w-32 shrink-0 text-xs text-foreground-subtle">
                {label}
              </span>
              <span className="min-w-0 flex-1 truncate font-mono text-sm text-foreground">
                {value}
              </span>
              <CopyButton
                size="sm"
                variant="ghost"
                value={value}
                className="opacity-0 transition-opacity group-hover:opacity-100"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
