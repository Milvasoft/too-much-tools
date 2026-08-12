"use client";

import { useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { filterGitMemo } from "./logic";

export default function GitMemoTool(_: ToolComponentProps) {
  void _;
  const [query, setQuery] = useState("");
  const groups = useMemo(() => filterGitMemo(query), [query]);

  return (
    <div className="max-w-3xl space-y-4">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search commands… (e.g. stash, undo, rebase)"
        spellCheck={false}
        className="h-10 w-full max-w-md rounded-lg border border-border bg-surface px-3 text-sm text-foreground focus:border-accent focus:outline-none"
      />

      {groups.length === 0 ? (
        <p className="text-sm text-foreground-muted">No commands match “{query}”.</p>
      ) : (
        groups.map((group) => (
          <div key={group.name} className="space-y-1.5">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-foreground-subtle">
              {group.name}
            </h2>
            <div className="overflow-hidden rounded-lg border border-border bg-surface">
              {group.commands.map((c) => (
                <div
                  key={c.command}
                  className="group flex items-center gap-3 border-b border-border/60 px-3 py-2 last:border-0"
                >
                  <code className="min-w-0 shrink-0 font-mono text-sm text-accent">
                    {c.command}
                  </code>
                  <span className="min-w-0 flex-1 truncate text-sm text-foreground-muted">
                    {c.description}
                  </span>
                  <CopyButton
                    size="sm"
                    variant="ghost"
                    value={c.command}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
