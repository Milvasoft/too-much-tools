"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { parsePhone } from "./logic";

const COUNTRIES = ["", "US", "GB", "TR", "DE", "FR", "NL", "IN", "BR", "JP", "AU"];

export default function PhoneParserTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "+1 415 555 2671");
  const [country, setCountry] = useState("");

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const result = useMemo(
    () => (input.trim() ? parsePhone(input, country || undefined) : null),
    [input, country],
  );

  return (
    <div className="max-w-2xl space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex flex-1 flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Phone number</span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            className="h-11 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Default country</span>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="h-11 w-36 rounded-lg border border-border bg-surface px-2 text-sm text-foreground focus:border-accent focus:outline-none"
          >
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c || "Auto (+ prefix)"}
              </option>
            ))}
          </select>
        </label>
      </div>

      {result && (
        <>
          <div
            className={`rounded-lg border px-4 py-3 text-sm font-medium ${
              result.valid
                ? "border-success/40 bg-success/10 text-success"
                : "border-danger/40 bg-danger/10 text-danger"
            }`}
          >
            {result.valid
              ? "Valid number ✓"
              : result.possible
                ? "Possible but not a valid number."
                : "Could not parse this number."}
          </div>

          {result.fields.length > 0 && (
            <div className="overflow-hidden rounded-lg border border-border bg-surface">
              {result.fields.map((f) => (
                <div
                  key={f.label}
                  className="group flex items-center gap-3 border-b border-border/60 px-3 py-2 last:border-0"
                >
                  <span className="w-36 shrink-0 text-xs text-foreground-subtle">
                    {f.label}
                  </span>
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
          )}
        </>
      )}
    </div>
  );
}
