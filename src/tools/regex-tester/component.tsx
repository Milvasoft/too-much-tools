"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { CopyButton } from "@/components/ui/CopyButton";
import { cn } from "@/components/ui/cn";
import { explainRegex, runRegex, type RegexEngine } from "./logic";

const FLAGS: { flag: string; label: string }[] = [
  { flag: "g", label: "global" },
  { flag: "i", label: "ignore case" },
  { flag: "m", label: "multiline" },
  { flag: "s", label: "dotall" },
  { flag: "u", label: "unicode" },
];

const EXAMPLE_TEXT =
  "Contact: ada@example.com and grace@dev.io\nOrder #1042 shipped on 2026-08-09.";

const CHEATSHEET: { title: string; rows: [string, string][] }[] = [
  {
    title: "Character classes",
    rows: [
      [".", "any character except newline"],
      ["\\w \\d \\s", "word, digit, whitespace"],
      ["\\W \\D \\S", "not word, digit, whitespace"],
      ["[abc]", "any of a, b, or c"],
      ["[^abc]", "not a, b, or c"],
      ["[a-g]", "character between a & g"],
    ],
  },
  {
    title: "Anchors",
    rows: [
      ["^abc$", "start / end of the string"],
      ["\\b \\B", "word, not-word boundary"],
    ],
  },
  {
    title: "Escaped characters",
    rows: [
      ["\\. \\* \\\\", "escaped special characters"],
      ["\\t \\n \\r", "tab, linefeed, carriage return"],
    ],
  },
  {
    title: "Groups & Lookaround",
    rows: [
      ["(abc)", "capture group"],
      ["\\1", "backreference to group #1"],
      ["(?:abc)", "non-capturing group"],
      ["(?=abc)", "positive lookahead"],
      ["(?!abc)", "negative lookahead"],
    ],
  },
  {
    title: "Quantifiers & Alternation",
    rows: [
      ["a* a+ a?", "0 or more, 1 or more, 0 or 1"],
      ["a{5} a{2,}", "exactly five, two or more"],
      ["a{1,3}", "between one & three"],
      ["a+? a{2,}?", "match as few as possible"],
      ["ab|cd", "match ab or cd"],
    ],
  },
];

type Tab = "replace" | "list" | "details" | "explain";

export default function RegexTesterTool({ initialInput }: ToolComponentProps) {
  const [pattern, setPattern] = useState("([\\w.]+)@([\\w.]+)");
  const [flags, setFlags] = useState("g");
  const [text, setText] = useState(initialInput ?? EXAMPLE_TEXT);
  useEffect(() => {
    if (initialInput !== undefined) setText(initialInput);
  }, [initialInput]);
  const [replacement, setReplacement] = useState("$1 [at] $2");
  const [engine, setEngine] = useState<RegexEngine>("js");
  const [tab, setTab] = useState<Tab>("list");
  const [showCheatsheet, setShowCheatsheet] = useState(true);

  const result = useMemo(
    () => runRegex(pattern, flags, text, tab === "replace" ? replacement : undefined, engine),
    [pattern, flags, text, replacement, tab, engine],
  );

  const explanation = useMemo(() => explainRegex(pattern), [pattern]);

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

  const TABS: { id: Tab; label: string }[] = [
    { id: "replace", label: "Replace" },
    { id: "list", label: "List" },
    { id: "details", label: "Details" },
    { id: "explain", label: "Explain" },
  ];

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4",
        showCheatsheet ? "lg:grid-cols-[240px_1fr]" : "lg:grid-cols-1",
      )}
    >
      {/* Cheatsheet */}
      {showCheatsheet && (
        <aside className="self-start overflow-hidden rounded-lg border border-border bg-surface">
          <div className="flex items-center justify-between border-b border-border bg-surface-secondary px-3 py-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-foreground-muted">
              Cheatsheet
            </span>
            <button
              onClick={() => setShowCheatsheet(false)}
              className="text-foreground-subtle hover:text-foreground"
              aria-label="Hide cheatsheet"
            >
              ×
            </button>
          </div>
          <div className="max-h-[70vh] overflow-auto px-3 py-2">
            {CHEATSHEET.map((section) => (
              <div key={section.title} className="mb-3 last:mb-0">
                <div className="mb-1 text-[11px] font-semibold text-accent">
                  {section.title}
                </div>
                {section.rows.map(([token, meaning]) => (
                  <button
                    key={token}
                    onClick={() => setPattern((p) => p + token.split(" ")[0])}
                    className="flex w-full items-baseline gap-2 rounded px-1 py-0.5 text-left hover:bg-surface-secondary"
                    title="Append to pattern"
                  >
                    <code className="shrink-0 font-mono text-[11px] text-foreground">
                      {token}
                    </code>
                    <span className="text-[11px] text-foreground-subtle">{meaning}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </aside>
      )}

      {/* Main */}
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {!showCheatsheet && (
            <button
              onClick={() => setShowCheatsheet(true)}
              className="h-9 rounded-md border border-border bg-surface px-2.5 text-xs text-foreground-muted hover:bg-surface-secondary"
            >
              Cheatsheet
            </button>
          )}
          <div className="flex min-w-0 flex-1 items-stretch overflow-hidden rounded-lg border border-border bg-surface font-mono text-sm">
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
          <select
            value={engine}
            onChange={(e) => setEngine(e.target.value as RegexEngine)}
            className="h-9 rounded-md border border-border bg-surface px-2 text-xs outline-none"
            aria-label="Regex engine"
          >
            <option value="js">JavaScript</option>
            <option value="dotnet">.NET (approx)</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {FLAGS.map((f) => (
            <label key={f.flag} className="flex items-center gap-1 text-xs text-foreground-muted" title={f.label}>
              <input type="checkbox" checked={flags.includes(f.flag)} onChange={() => toggleFlag(f.flag)} />
              <span className="font-mono">{f.flag}</span>
            </label>
          ))}
          <span className="ml-auto text-xs text-foreground-subtle">
            {result.error ? (
              <span className="text-danger">{result.error}</span>
            ) : (
              `${result.matches.length} match${result.matches.length === 1 ? "" : "es"}`
            )}
          </span>
        </div>

        <ToolEditor label="Test string" value={text} onChange={setText} minRows={7} />

        {/* Highlighted preview */}
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          <div className="border-b border-border bg-surface-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
            Match preview
          </div>
          <pre className="max-h-40 overflow-auto whitespace-pre-wrap break-words px-3 py-2 font-mono text-sm text-foreground">
            {result.error ? (
              <span className="text-danger">{result.error}</span>
            ) : highlighted ? (
              highlighted
            ) : (
              <span className="text-foreground-subtle">No matches.</span>
            )}
          </pre>
        </div>

        {/* Tools tabs */}
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          <div className="flex border-b border-border bg-surface-secondary">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "h-9 px-4 text-sm font-medium transition-colors",
                  tab === t.id
                    ? "border-b-2 border-accent text-foreground"
                    : "text-foreground-muted hover:text-foreground",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="max-h-[50vh] overflow-auto p-3">
            {tab === "replace" && (
              <div className="flex flex-col gap-2">
                <input
                  value={replacement}
                  onChange={(e) => setReplacement(e.target.value)}
                  placeholder="Replacement"
                  aria-label="Replacement"
                  className="h-9 rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground outline-none focus:border-accent"
                />
                <p className="text-[11px] text-foreground-subtle">
                  Use <code className="font-mono">$1</code> / <code className="font-mono">$&lt;name&gt;</code>{" "}
                  for groups, <code className="font-mono">$$</code> for a literal $.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-foreground-muted">
                    Result
                  </span>
                  <CopyButton size="sm" variant="ghost" value={result.replacement ?? ""} />
                </div>
                <pre className="whitespace-pre-wrap break-words rounded bg-surface-secondary px-3 py-2 font-mono text-sm text-foreground">
                  {result.replacement ?? ""}
                </pre>
              </div>
            )}

            {tab === "list" &&
              (result.matches.length === 0 ? (
                <p className="text-sm text-foreground-subtle">No matches.</p>
              ) : (
                <div className="flex flex-col gap-1">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-xs text-foreground-subtle">
                      {result.matches.length} matches
                    </span>
                    <CopyButton
                      size="sm"
                      variant="ghost"
                      value={result.matches.map((m) => m.match).join("\n")}
                      label="Copy all"
                    />
                  </div>
                  {result.matches.slice(0, 500).map((m, i) => (
                    <div key={i} className="flex items-center justify-between border-b border-border/50 py-1 font-mono text-xs last:border-0">
                      <span className="text-foreground">{m.match || "∅"}</span>
                      <span className="text-foreground-subtle">@ {m.index}</span>
                    </div>
                  ))}
                </div>
              ))}

            {tab === "details" &&
              (result.matches.length === 0 ? (
                <p className="text-sm text-foreground-subtle">No matches.</p>
              ) : (
                <div className="flex flex-col gap-3">
                  {result.matches.slice(0, 200).map((m, i) => (
                    <div key={i} className="rounded border border-border/60 p-2 text-xs">
                      <div className="mb-1 flex items-center justify-between font-mono">
                        <span className="text-foreground">Match {i + 1}: {m.match || "∅"}</span>
                        <span className="text-foreground-subtle">
                          [{m.index}–{m.index + m.match.length}]
                        </span>
                      </div>
                      {m.groups.length === 0 &&
                      Object.keys(m.namedGroups).length === 0 ? (
                        <p className="text-foreground-subtle">No capture groups.</p>
                      ) : (
                        <div className="space-y-0.5 font-mono text-foreground-muted">
                          {m.groups.map((g, gi) => (
                            <div key={gi}>
                              <span className="text-[var(--syntax-key)]">${gi + 1}</span>: {g || "∅"}
                            </div>
                          ))}
                          {Object.entries(m.namedGroups).map(([k, v]) => (
                            <div key={k}>
                              <span className="text-[var(--syntax-key)]">${"<"}{k}{">"}</span>: {v || "∅"}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}

            {tab === "explain" &&
              (explanation.length === 0 ? (
                <p className="text-sm text-foreground-subtle">Enter a pattern to explain it.</p>
              ) : (
                <div className="flex flex-col">
                  {explanation.map((t, i) => (
                    <div key={i} className="flex items-baseline gap-3 border-b border-border/50 py-1.5 last:border-0">
                      <code className="shrink-0 rounded bg-surface-secondary px-1.5 py-0.5 font-mono text-xs text-foreground">
                        {t.token}
                      </code>
                      <span className="text-sm text-foreground-muted">{t.description}</span>
                    </div>
                  ))}
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
