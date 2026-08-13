"use client";

import { useEffect, useMemo, useState } from "react";
import { SplitGrid } from "@/components/tool/SplitGrid";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { parsedToJson, parseUrl } from "./logic";

const FIELDS: { key: keyof ReturnType<typeof parseUrl>; label: string }[] = [
  { key: "protocol", label: "Protocol" },
  { key: "username", label: "Username" },
  { key: "password", label: "Password" },
  { key: "hostname", label: "Hostname" },
  { key: "port", label: "Port" },
  { key: "origin", label: "Origin" },
  { key: "pathname", label: "Path" },
  { key: "hash", label: "Fragment" },
];

export default function UrlParserTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(
    initialInput ?? "https://user@example.com:8080/path/to?page=2&sort=asc#section",
  );
  const definition = getDefinition("url-parser")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { parsed, json, error } = useMemo(() => {
    if (!input.trim())
      return { parsed: null, json: "", error: null as string | null };
    try {
      const p = parseUrl(input);
      return { parsed: p, json: parsedToJson(p), error: null };
    } catch (e) {
      return { parsed: null, json: "", error: e instanceof Error ? e.message : "Invalid URL" };
    }
  }, [input]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          placeholder="https://example.com/path?query=value"
          aria-label="URL"
          className="h-11 flex-1 rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground outline-none focus:border-accent"
        />
        {parsed && <SendToMenu source={definition} value={json} />}
      </div>

      {error && <p className="text-sm text-danger">{error}</p>}

      {parsed && (
        <SplitGrid leftLabel="Components" rightLabel="Details">
          <div className="overflow-hidden rounded-lg border border-border bg-surface">
            <div className="border-b border-border bg-surface-secondary px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
              Components
            </div>
            {FIELDS.map((f) => (
              <div
                key={f.key}
                className="flex items-center gap-3 border-b border-border/60 px-3 py-1.5 text-sm last:border-0"
              >
                <span className="w-24 shrink-0 text-xs text-foreground-subtle">
                  {f.label}
                </span>
                <span className="min-w-0 flex-1 truncate font-mono text-foreground">
                  {String(parsed[f.key]) || "—"}
                </span>
              </div>
            ))}
          </div>

          <div className="overflow-hidden rounded-lg border border-border bg-surface">
            <div className="flex items-center justify-between border-b border-border bg-surface-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
              <span>Query parameters ({parsed.params.length})</span>
            </div>
            {parsed.params.length ? (
              parsed.params.map((p, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 border-b border-border/60 px-3 py-1.5 text-sm last:border-0"
                >
                  <span className="min-w-0 max-w-[40%] truncate font-mono text-[var(--syntax-key)]">
                    {p.key}
                  </span>
                  <span className="min-w-0 flex-1 truncate font-mono text-foreground">
                    {p.value}
                  </span>
                </div>
              ))
            ) : (
              <div className="px-3 py-2 text-xs text-foreground-subtle">
                No query parameters.
              </div>
            )}
          </div>
        </SplitGrid>
      )}

      {parsed && (
        <div className="flex justify-end">
          <CopyButton size="sm" variant="secondary" value={json} label="Copy JSON" />
        </div>
      )}
    </div>
  );
}
