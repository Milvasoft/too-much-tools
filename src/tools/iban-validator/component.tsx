"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { parseIban } from "./logic";

export default function IbanValidatorTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "GB82 WEST 1234 5698 7654 32");

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const result = useMemo(() => (input.trim() ? parseIban(input) : null), [input]);

  return (
    <div className="max-w-2xl space-y-4">
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-foreground-muted">IBAN</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          className="h-11 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm uppercase text-foreground focus:border-accent focus:outline-none"
        />
      </label>

      {result && (
        <>
          <div
            className={`rounded-lg border px-4 py-3 text-sm font-medium ${
              result.valid
                ? "border-success/40 bg-success/10 text-success"
                : "border-danger/40 bg-danger/10 text-danger"
            }`}
          >
            {result.valid ? "Valid IBAN ✓" : result.error}
          </div>

          <div className="overflow-hidden rounded-lg border border-border bg-surface">
            <Row label="Formatted" value={result.formatted} />
            <Row label="Country" value={result.countryCode} />
            <Row label="Check digits" value={result.checkDigits} />
            <Row label="BBAN" value={result.bban} />
            {result.lengthExpected ? (
              <Row label="Expected length" value={String(result.lengthExpected)} />
            ) : null}
          </div>
        </>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="group flex items-center gap-3 border-b border-border/60 px-3 py-2 last:border-0">
      <span className="w-36 shrink-0 text-xs text-foreground-subtle">{label}</span>
      <span className="min-w-0 flex-1 break-all font-mono text-sm text-foreground">
        {value}
      </span>
      <CopyButton
        size="sm"
        variant="ghost"
        value={value}
        className="opacity-0 transition-opacity group-hover:opacity-100"
      />
    </div>
  );
}
