"use client";

import { useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { CopyButton } from "@/components/ui/CopyButton";
import { runRegex, type RegexEngine } from "./logic";

const FLAGS: { flag: string; label: string }[] = [
  { flag: "g", label: "global" },
  { flag: "i", label: "ignore case" },
  { flag: "m", label: "multiline" },
  { flag: "s", label: "dotall" },
  { flag: "u", label: "unicode" },
];

const EXAMPLE_TEXT =
  "Contact: ada@example.com and grace@dev.io\nOrder #1042 shipped on 2026-08-09.";

export default function RegexTesterTool({ initialInput }: ToolComponentProps) {
  const [pattern, setPattern] = useState("[\\w.]+@[\\w.]+");
  const [flags, setFlags] = useState("g");
  const [text, setText] = useState(initialInput ?? EXAMPLE_TEXT);
  const [replacement, setReplacement] = useState("");
  const [showReplace, setShowReplace] = useState(false);
  const [engine, setEngine] = useState<RegexEngine>("js");

  const result = useMemo(
    () => runRegex(pattern, flags, text, showReplace ? replacement : undefined, engine),
    [pattern, flags, text, replacement, showReplace, engine],
  );

  const toggleFlag = (flag: string) =>
    setFlags((f) => (f.includes(flag) ? f.replace(flag, "") : f + flag));

  const highlighted = useMemo(() => {
    if (result.error || result.matches.length === 0) return null;
    const nodes: React.ReactNode[] = [];
    let cursor = 0;
    result.matches.forEach((m, i) => {
      if (m.index > cursor) nodes.push(text.slice(cursor, m.index));
      nodes.push(
        <mark
          key={i}
          className="rounded bg-[color-mix(in_srgb,var(--accent)_28%,transparent)] text-foreground"
        >
          {m.match || "∅"}
        </mark>,
      );
      cursor = m.index + m.match.length;
    });
    if (cursor < text.length) nodes.push(text.slice(cursor));
    return nodes;
  }, [result, text]);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
      <div className="flex flex-col gap-3">
        <div className="flex items-stretch overflow-hidden rounded-lg border border-border bg-surface font-mono text-sm">
          <span className="flex items-center border-r border-border bg-surface-secondary px-2 text-foreground-subtle">
            /
          </span>
          <input
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            spellCheck={false}
            placeholder="pattern"
            aria-label="Regex pattern"
            className="min-w-0 flex-1 bg-transparent px-2 py-2 text-foreground outline-none"
          />
          <span className="flex items-center border-l border-border bg-surface-secondary px-2 text-foreground-subtle">
            /{flags}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {FLAGS.map((f) => (
            <label
              key={f.flag}
              className="flex items-center gap-1 text-xs text-foreground-muted"
              title={f.label}
            >
              <input
                type="checkbox"
                checked={flags.includes(f.flag)}
                onChange={() => toggleFlag(f.flag)}
              />
              <span className="font-mono">{f.flag}</span>
            </label>
          ))}
          <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
            Engine
            <select
              value={engine}
              onChange={(e) => setEngine(e.target.value as RegexEngine)}
              className="h-7 rounded-md border border-border bg-surface px-1.5 text-xs outline-none"
            >
              <option value="js">JavaScript</option>
              <option value="dotnet">.NET (approx)</option>
            </select>
          </label>
          <label className="ml-auto flex items-center gap-1.5 text-xs text-foreground-muted">
            <input
              type="checkbox"
              checked={showReplace}
              onChange={(e) => setShowReplace(e.target.checked)}
            />
            Replace
          </label>
        </div>

        <ToolEditor
          label="Test string"
          value={text}
          onChange={setText}
          minRows={8}
        />

        {showReplace && (
          <div className="flex flex-col gap-1">
            <input
              value={replacement}
              onChange={(e) => setReplacement(e.target.value)}
              placeholder="Replacement"
              aria-label="Replacement"
              className="h-9 rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground outline-none focus:border-accent"
            />
            <p className="px-1 text-[11px] text-foreground-subtle">
              Use <code className="font-mono">$1</code> / <code className="font-mono">$&lt;name&gt;</code>{" "}
              for capture groups, and <code className="font-mono">$$</code> for a literal
              <span className="font-mono"> $</span>.
            </p>
          </div>
        )}

        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          <div className="flex items-center justify-between border-b border-border bg-surface-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
            <span>{showReplace ? "Replacement result" : "Match preview"}</span>
            <CopyButton
              size="sm"
              variant="ghost"
              value={
                showReplace
                  ? (result.replacement ?? "")
                  : result.matches.map((m) => m.match).join("\n")
              }
            />
          </div>
          <pre className="max-h-60 overflow-auto whitespace-pre-wrap break-words px-3 py-2 font-mono text-sm text-foreground">
            {result.error ? (
              <span className="text-danger">{result.error}</span>
            ) : showReplace ? (
              (result.replacement ?? "")
            ) : highlighted ? (
              highlighted
            ) : (
              <span className="text-foreground-subtle">No matches.</span>
            )}
          </pre>
        </div>
      </div>

      <div className="flex flex-col gap-2 self-start">
        <div className="flex items-center justify-between rounded-lg border border-border bg-surface px-3 py-2 text-sm">
          <span className="text-foreground-muted">Matches</span>
          <span className="font-mono font-semibold text-foreground">
            {result.matches.length}
          </span>
        </div>
        <div className="rounded-lg border border-border bg-surface-secondary px-3 py-2 text-[11px] leading-relaxed text-foreground-muted">
          {engine === "js" ? (
            <>
              Engine: <span className="font-medium text-foreground">JavaScript</span>.
              Behavior can differ from .NET or PCRE regex.
            </>
          ) : (
            <>
              Engine:{" "}
              <span className="font-medium text-foreground">.NET (approximated)</span>.
              Runs on JavaScript with light syntax translation
              (<span className="font-mono">(?&apos;name&apos;)</span>,{" "}
              <span className="font-mono">\A</span>, <span className="font-mono">\z</span>);
              advanced .NET features (balancing groups, variable look-behind) aren&apos;t
              supported.
            </>
          )}
        </div>
        <div className="max-h-[50vh] overflow-auto rounded-lg border border-border bg-surface">
          {result.matches.length === 0 ? (
            <div className="px-3 py-3 text-xs text-foreground-subtle">
              No matches yet.
            </div>
          ) : (
            result.matches.slice(0, 200).map((m, i) => (
              <div key={i} className="border-b border-border/60 px-3 py-2 text-xs last:border-0">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-foreground">{m.match || "∅"}</span>
                  <span className="text-foreground-subtle">@ {m.index}</span>
                </div>
                {m.groups.length > 0 && (
                  <div className="mt-1 space-y-0.5 text-foreground-muted">
                    {m.groups.map((g, gi) => (
                      <div key={gi} className="font-mono">
                        ${gi + 1}: {g || "∅"}
                      </div>
                    ))}
                    {Object.entries(m.namedGroups).map(([k, v]) => (
                      <div key={k} className="font-mono">
                        ${"<"}
                        {k}
                        {">"}: {v || "∅"}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
