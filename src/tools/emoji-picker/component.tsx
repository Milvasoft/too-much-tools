"use client";

import { useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { EMOJI_GROUPS, searchEmojis, type EmojiEntry } from "./logic";

const LIMIT = 300;

export default function EmojiPickerTool(_: ToolComponentProps) {
  void _;
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");
  const [copied, setCopied] = useState<string | null>(null);

  const results = useMemo(() => searchEmojis(query, group), [query, group]);
  const shown = results.slice(0, LIMIT);

  const copy = async (e: EmojiEntry) => {
    try {
      await navigator.clipboard.writeText(e.char);
      setCopied(e.char);
      setTimeout(() => setCopied((c) => (c === e.char ? null : c)), 1200);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search emojis… (e.g. rocket, heart, smile)"
          spellCheck={false}
          className="h-10 w-full max-w-sm rounded-lg border border-border bg-surface px-3 text-sm text-foreground focus:border-accent focus:outline-none"
        />
        <select
          value={group}
          onChange={(e) => setGroup(e.target.value)}
          className="h-10 rounded-lg border border-border bg-surface px-2 text-sm text-foreground focus:border-accent focus:outline-none"
        >
          <option value="All">All groups</option>
          {EMOJI_GROUPS.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        <span className="text-xs text-foreground-subtle">
          {results.length} match{results.length === 1 ? "" : "es"}
          {results.length > LIMIT ? ` · showing ${LIMIT}` : ""}
        </span>
      </div>

      {copied && (
        <div className="text-sm text-success">Copied {copied} to clipboard.</div>
      )}

      <div className="grid grid-cols-[repeat(auto-fill,minmax(3rem,1fr))] gap-1">
        {shown.map((e) => (
          <button
            key={e.char}
            onClick={() => copy(e)}
            title={e.name}
            className="flex h-12 items-center justify-center rounded-md border border-transparent text-2xl transition-colors hover:border-border hover:bg-surface-secondary"
          >
            {e.char}
          </button>
        ))}
      </div>

      {results.length === 0 && (
        <p className="text-sm text-foreground-muted">No emojis match “{query}”.</p>
      )}
    </div>
  );
}
