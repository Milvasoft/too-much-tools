"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { lookupMac } from "./logic";
import { OUI_COUNT } from "./oui-data";

export default function MacAddressLookupTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "20:37:06:12:34:56");

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { result, error } = useMemo(() => {
    if (!input.trim()) return { result: null, error: null as string | null };
    try {
      return { result: lookupMac(input), error: null };
    } catch (e) {
      return { result: null, error: e instanceof Error ? e.message : "Invalid MAC." };
    }
  }, [input]);

  return (
    <div className="max-w-2xl space-y-4">
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-foreground-muted">MAC address or OUI</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          placeholder="20:37:06:12:34:56"
          className="h-10 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
        />
      </label>

      {error ? (
        <p className="text-sm text-danger">{error}</p>
      ) : result ? (
        <div className="space-y-3">
          <div className="rounded-lg border border-border bg-surface p-4">
            <div className="mb-1 text-xs uppercase tracking-wide text-foreground-subtle">
              Vendor
            </div>
            {result.vendor ? (
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold text-foreground">
                  {result.vendor}
                </span>
                <CopyButton size="sm" variant="ghost" value={result.vendor} />
              </div>
            ) : (
              <p className="text-sm text-foreground-muted">
                Not in the bundled dataset. This tool ships a curated set of{" "}
                {OUI_COUNT} common OUIs, not the full IEEE registry.
              </p>
            )}
          </div>

          <div className="overflow-hidden rounded-lg border border-border bg-surface">
            <Row label="OUI" value={result.ouiFormatted} />
            <Row
              label="Administration"
              value={result.locallyAdministered ? "Locally administered" : "Universally administered (OUI)"}
            />
            <Row
              label="Cast"
              value={result.multicast ? "Multicast / group" : "Unicast"}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-border/60 px-3 py-2 last:border-0">
      <span className="w-32 shrink-0 text-xs text-foreground-subtle">{label}</span>
      <span className="min-w-0 flex-1 truncate font-mono text-sm text-foreground">
        {value}
      </span>
    </div>
  );
}
