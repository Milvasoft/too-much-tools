"use client";

import { useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { filterMimes, filterStatuses } from "./logic";

type Tab = "http" | "mime";

export default function HttpMimeTool(_props: ToolComponentProps) {
  const [tab, setTab] = useState<Tab>("http");
  const [query, setQuery] = useState("");

  const statuses = useMemo(() => filterStatuses(query), [query]);
  const mimes = useMemo(() => filterMimes(query), [query]);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-3 flex items-center gap-3">
        <div className="inline-flex overflow-hidden rounded-md border border-border">
          {(["http", "mime"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`h-8 px-3 text-sm font-medium transition-colors ${
                tab === t
                  ? "bg-accent text-accent-foreground"
                  : "bg-surface text-foreground-muted hover:bg-surface-secondary"
              }`}
            >
              {t === "http" ? "HTTP Status" : "MIME Types"}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={tab === "http" ? "Search code or text…" : "Search extension or type…"}
          aria-label="Search"
          className="h-8 flex-1 rounded-md border border-border bg-surface px-3 text-sm text-foreground outline-none focus:border-accent"
        />
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-surface">
        {tab === "http"
          ? statuses.map((s) => (
              <div
                key={s.code}
                className="group flex items-center gap-3 border-b border-border/60 px-3 py-2 last:border-0"
              >
                <span className="w-10 shrink-0 font-mono text-sm font-semibold text-accent">
                  {s.code}
                </span>
                <div className="min-w-0 flex-1">
                  <span className="text-sm text-foreground">{s.message}</span>
                  <span className="ml-2 text-xs text-foreground-subtle">
                    {s.description}
                  </span>
                </div>
                <CopyButton
                  size="sm"
                  variant="ghost"
                  value={`${s.code} ${s.message}`}
                  className="opacity-0 transition-opacity group-hover:opacity-100"
                />
              </div>
            ))
          : mimes.map((m) => (
              <div
                key={m.ext + m.type}
                className="group flex items-center gap-3 border-b border-border/60 px-3 py-2 last:border-0"
              >
                <span className="w-16 shrink-0 font-mono text-sm text-foreground-muted">
                  .{m.ext}
                </span>
                <span className="min-w-0 flex-1 truncate font-mono text-sm text-foreground">
                  {m.type}
                </span>
                <CopyButton
                  size="sm"
                  variant="ghost"
                  value={m.type}
                  className="opacity-0 transition-opacity group-hover:opacity-100"
                />
              </div>
            ))}
        {tab === "http" && statuses.length === 0 && (
          <div className="px-3 py-3 text-sm text-foreground-subtle">No matches.</div>
        )}
        {tab === "mime" && mimes.length === 0 && (
          <div className="px-3 py-3 text-sm text-foreground-subtle">No matches.</div>
        )}
      </div>
    </div>
  );
}
