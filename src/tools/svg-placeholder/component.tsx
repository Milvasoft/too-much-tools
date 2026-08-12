"use client";

import { useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { generateSvg, svgToDataUri, type SvgOptions } from "./logic";

export default function SvgPlaceholderTool(_: ToolComponentProps) {
  void _;
  const [opts, setOpts] = useState<SvgOptions>({
    width: 480,
    height: 240,
    bg: "#1f6feb",
    fg: "#ffffff",
    text: "",
  });

  const svg = useMemo(
    () => generateSvg({ ...opts, text: opts.text || undefined }),
    [opts],
  );
  const dataUri = useMemo(() => svgToDataUri(svg), [svg]);
  const set = <K extends keyof SvgOptions>(k: K, v: SvgOptions[K]) =>
    setOpts((o) => ({ ...o, [k]: v }));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <Num label="Width" value={opts.width} onChange={(v) => set("width", v)} />
        <Num label="Height" value={opts.height} onChange={(v) => set("height", v)} />
        <Color label="Background" value={opts.bg} onChange={(v) => set("bg", v)} />
        <Color label="Text color" value={opts.fg} onChange={(v) => set("fg", v)} />
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">
            Text (optional)
          </span>
          <input
            value={opts.text ?? ""}
            onChange={(e) => set("text", e.target.value)}
            placeholder={`${opts.width}×${opts.height}`}
            className="h-9 w-40 rounded-md border border-border bg-surface px-2 text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>
      </div>

      <div className="flex justify-center overflow-auto rounded-lg border border-border bg-[repeating-conic-gradient(var(--surface-secondary)_0%_25%,transparent_0%_50%)] bg-[length:20px_20px] p-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={dataUri} alt="SVG placeholder preview" className="max-w-full" />
      </div>

      <Output label="SVG markup" value={svg} />
      <Output label="Data URI" value={dataUri} />
    </div>
  );
}

function Num({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs font-medium text-foreground-muted">{label}</span>
      <input
        type="number"
        min={1}
        max={4000}
        value={value}
        onChange={(e) => onChange(Math.max(1, Math.min(4000, Number(e.target.value) || 1)))}
        className="h-9 w-24 rounded-md border border-border bg-surface px-2 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
      />
    </label>
  );
}

function Color({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs font-medium text-foreground-muted">{label}</span>
      <div className="flex items-center gap-1.5">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 w-9 cursor-pointer rounded border border-border bg-surface"
        />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 w-24 rounded-md border border-border bg-surface px-2 font-mono text-xs text-foreground focus:border-accent focus:outline-none"
        />
      </div>
    </label>
  );
}

function Output({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2">
      <span className="w-24 shrink-0 text-xs text-foreground-subtle">{label}</span>
      <span className="min-w-0 flex-1 truncate font-mono text-xs text-foreground">
        {value}
      </span>
      <CopyButton size="sm" variant="ghost" value={value} />
    </div>
  );
}
