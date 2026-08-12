"use client";

import { useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { intToRoman, romanToInt } from "./logic";

export default function RomanNumeralConverterTool(_: ToolComponentProps) {
  void _;
  const [arabic, setArabic] = useState("1994");
  const [roman, setRoman] = useState("MCMXCIV");
  const [error, setError] = useState<string | null>(null);

  const onArabic = (v: string) => {
    setArabic(v);
    if (!v.trim()) {
      setRoman("");
      setError(null);
      return;
    }
    try {
      setRoman(intToRoman(Number(v)));
      setError(null);
    } catch (e) {
      setRoman("");
      setError(e instanceof Error ? e.message : "Invalid number.");
    }
  };

  const onRoman = (v: string) => {
    setRoman(v.toUpperCase());
    if (!v.trim()) {
      setArabic("");
      setError(null);
      return;
    }
    try {
      setArabic(String(romanToInt(v)));
      setError(null);
    } catch (e) {
      setArabic("");
      setError(e instanceof Error ? e.message : "Invalid numeral.");
    }
  };

  const romanValue = useMemo(() => roman, [roman]);

  return (
    <div className="max-w-lg space-y-4">
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-foreground-muted">Number (1–3999)</span>
        <input
          value={arabic}
          onChange={(e) => onArabic(e.target.value)}
          inputMode="numeric"
          spellCheck={false}
          className="h-11 w-full rounded-lg border border-border bg-surface px-3 font-mono text-lg text-foreground focus:border-accent focus:outline-none"
        />
      </label>

      <div className="text-center text-foreground-subtle">⇅</div>

      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-foreground-muted">Roman numeral</span>
        <div className="flex gap-2">
          <input
            value={romanValue}
            onChange={(e) => onRoman(e.target.value)}
            spellCheck={false}
            className="h-11 w-full rounded-lg border border-border bg-surface px-3 font-mono text-lg tracking-widest text-foreground focus:border-accent focus:outline-none"
          />
          <CopyButton variant="secondary" className="h-11" value={roman} />
        </div>
      </label>

      {error && <p className="text-sm text-danger">{error}</p>}
    </div>
  );
}
