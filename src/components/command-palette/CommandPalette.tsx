"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getAllDefinitions, getDefinition, searchTools } from "@/lib/registry";
import { stageTransfer } from "@/lib/transfer/transfer";
import { detectContent } from "@/tools/smart-paste/logic";
import { cn } from "@/components/ui/cn";
import { ACTION_COMMANDS, toolToCommand, type Command } from "./commands";

export function CommandPalette({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const allDefs = useMemo(() => getAllDefinitions(), []);

  const commands = useMemo<Command[]>(() => {
    const q = query.trim();

    // Smart paste: if the query looks like pasted content (JWT, JSON, SQL…),
    // offer to open it in the matching tool, seeded with the value.
    const smartCmds: Command[] =
      q.length >= 8
        ? (detectContent(q)[0]?.toolIds ?? []).slice(0, 3).flatMap((toolId) => {
            const def = getDefinition(toolId);
            const det = detectContent(q)[0];
            return def
              ? [
                  {
                    kind: "smart" as const,
                    id: `smart-${toolId}`,
                    title: `Open in ${def.name}`,
                    subtitle: `Detected: ${det.label}`,
                    keywords: [],
                    toolId,
                    value: q,
                  },
                ]
              : [];
          })
        : [];

    const toolCmds = searchTools(query, allDefs).map((r) => toolToCommand(r.definition));
    const ql = q.toLowerCase();
    const actionCmds = ql
      ? ACTION_COMMANDS.filter((c) =>
          [c.title, ...c.keywords].some((t) => t.toLowerCase().includes(ql)),
        )
      : [];
    return [...smartCmds, ...toolCmds, ...actionCmds];
  }, [query, allDefs]);

  // Reset on open/close.
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isOpen]);

  useEffect(() => setActive(0), [query]);

  const run = (cmd: Command) => {
    onClose();
    if (cmd.kind === "tool") {
      router.push(`/tools/${cmd.id}`);
    } else if (cmd.kind === "smart") {
      stageTransfer({ toolId: cmd.toolId, value: cmd.value });
      router.push(`/tools/${cmd.toolId}`);
    } else {
      cmd.run();
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, commands.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const cmd = commands[active];
      if (cmd) run(cmd);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden
      />
      <div className="relative z-10 flex max-h-[70vh] w-full max-w-xl flex-col overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-2xl">
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Search tools and actions…"
          className="h-12 shrink-0 border-b border-border bg-transparent px-4 text-sm text-foreground outline-none placeholder:text-foreground-subtle"
          aria-label="Search tools"
          aria-activedescendant={`cmd-${active}`}
          role="combobox"
          aria-expanded
          aria-controls="cmd-list"
        />

        <div ref={listRef} id="cmd-list" role="listbox" className="min-h-0 flex-1 overflow-auto py-1">
          {commands.length === 0 ? (
            <div className="px-4 py-6 text-center text-sm text-foreground-subtle">
              No results for “{query}”.
            </div>
          ) : (
            commands.map((cmd, i) => (
              <button
                key={`${cmd.kind}-${cmd.id}`}
                id={`cmd-${i}`}
                data-index={i}
                role="option"
                aria-selected={i === active}
                onClick={() => run(cmd)}
                onMouseMove={() => setActive(i)}
                className={cn(
                  "flex w-full items-center gap-3 px-4 py-2 text-left",
                  i === active ? "bg-surface-secondary" : "",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-semibold",
                    cmd.kind === "tool"
                      ? "border border-border text-foreground-subtle"
                      : "bg-accent-muted text-accent",
                  )}
                >
                  {cmd.kind === "tool" ? "⌘" : cmd.kind === "smart" ? "⇥" : "▸"}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-foreground">
                    {cmd.title}
                  </span>
                  <span className="block truncate text-xs text-foreground-subtle">
                    {cmd.subtitle}
                  </span>
                </span>
              </button>
            ))
          )}
        </div>

        <div className="flex shrink-0 items-center gap-3 border-t border-border px-4 py-2 text-[11px] text-foreground-subtle">
          <span>↑↓ navigate</span>
          <span>↵ open</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}
