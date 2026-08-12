"use client";

import { useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import {
  fromOctal,
  toOctal,
  toSymbolic,
  type Perm,
  type Permissions,
} from "./logic";

type Scope = "owner" | "group" | "other";
type Bit = "read" | "write" | "execute";

const SCOPES: Scope[] = ["owner", "group", "other"];
const BITS: { key: Bit; label: string }[] = [
  { key: "read", label: "Read (4)" },
  { key: "write", label: "Write (2)" },
  { key: "execute", label: "Execute (1)" },
];

const EMPTY: Perm = { read: false, write: false, execute: false };

export default function ChmodCalculatorTool(_: ToolComponentProps) {
  void _;
  const [perms, setPerms] = useState<Permissions>({
    owner: { read: true, write: true, execute: true },
    group: { read: true, write: false, execute: true },
    other: { read: true, write: false, execute: true },
  });

  const octal = toOctal(perms);
  const symbolic = toSymbolic(perms);

  const toggle = (scope: Scope, bit: Bit) =>
    setPerms((p) => ({ ...p, [scope]: { ...p[scope], [bit]: !p[scope][bit] } }));

  const onOctal = (v: string) => {
    try {
      setPerms(fromOctal(v));
    } catch {
      // ignore partial/invalid entries while typing
    }
  };

  return (
    <div className="max-w-2xl space-y-5">
      <div className="overflow-hidden rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-surface-secondary text-left text-xs uppercase tracking-wide text-foreground-muted">
              <th className="px-3 py-2 font-semibold">Who</th>
              {BITS.map((b) => (
                <th key={b.key} className="px-3 py-2 text-center font-semibold">
                  {b.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SCOPES.map((scope) => (
              <tr key={scope} className="border-t border-border/60">
                <td className="px-3 py-2 capitalize text-foreground">{scope}</td>
                {BITS.map((b) => (
                  <td key={b.key} className="px-3 py-2 text-center">
                    <input
                      type="checkbox"
                      checked={(perms[scope] ?? EMPTY)[b.key]}
                      onChange={() => toggle(scope, b.key)}
                      className="h-4 w-4 accent-[var(--accent)]"
                      aria-label={`${scope} ${b.key}`}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-end gap-6">
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Octal</span>
          <div className="flex items-center gap-2">
            <input
              value={octal}
              onChange={(e) => onOctal(e.target.value)}
              spellCheck={false}
              className="h-11 w-28 rounded-lg border border-border bg-surface px-3 font-mono text-lg text-foreground focus:border-accent focus:outline-none"
            />
            <CopyButton size="sm" variant="ghost" value={octal} />
          </div>
        </label>

        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Symbolic</span>
          <div className="flex items-center gap-2">
            <span className="font-mono text-lg tracking-widest text-foreground">
              {symbolic}
            </span>
            <CopyButton size="sm" variant="ghost" value={symbolic} />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Command</span>
          <div className="flex items-center gap-2">
            <code className="rounded bg-surface-secondary px-2 py-1 font-mono text-sm text-foreground">
              chmod {octal} file
            </code>
            <CopyButton size="sm" variant="ghost" value={`chmod ${octal} file`} />
          </div>
        </div>
      </div>
    </div>
  );
}
