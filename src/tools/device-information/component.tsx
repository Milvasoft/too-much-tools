"use client";

import { useEffect, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";

interface Info {
  label: string;
  value: string;
}

function collect(): Info[] {
  const nav = navigator as Navigator & { deviceMemory?: number };
  const dpr = window.devicePixelRatio || 1;
  return [
    { label: "Screen resolution", value: `${screen.width} × ${screen.height}` },
    {
      label: "Available screen",
      value: `${screen.availWidth} × ${screen.availHeight}`,
    },
    { label: "Viewport", value: `${window.innerWidth} × ${window.innerHeight}` },
    { label: "Device pixel ratio", value: `${dpr}` },
    { label: "Color depth", value: `${screen.colorDepth}-bit` },
    { label: "Orientation", value: screen.orientation?.type ?? "unknown" },
    { label: "Platform", value: nav.platform || "unknown" },
    { label: "Languages", value: nav.languages?.join(", ") || nav.language },
    { label: "CPU cores", value: `${nav.hardwareConcurrency ?? "?"}` },
    {
      label: "Device memory",
      value: nav.deviceMemory ? `${nav.deviceMemory} GB` : "unavailable",
    },
    { label: "Online", value: nav.onLine ? "yes" : "no" },
    { label: "Cookies enabled", value: nav.cookieEnabled ? "yes" : "no" },
    { label: "Time zone", value: Intl.DateTimeFormat().resolvedOptions().timeZone },
    { label: "User agent", value: nav.userAgent },
  ];
}

export default function DeviceInformationTool(_: ToolComponentProps) {
  void _;
  const [info, setInfo] = useState<Info[]>([]);

  useEffect(() => {
    const update = () => setInfo(collect());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div className="max-w-2xl overflow-hidden rounded-lg border border-border bg-surface">
      {info.map((f) => (
        <div
          key={f.label}
          className="group flex items-center gap-3 border-b border-border/60 px-3 py-2 last:border-0"
        >
          <span className="w-40 shrink-0 text-xs text-foreground-subtle">{f.label}</span>
          <span className="min-w-0 flex-1 truncate font-mono text-sm text-foreground">
            {f.value}
          </span>
          <CopyButton
            size="sm"
            variant="ghost"
            value={f.value}
            className="opacity-0 transition-opacity group-hover:opacity-100"
          />
        </div>
      ))}
    </div>
  );
}
