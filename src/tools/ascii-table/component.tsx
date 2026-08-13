"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { ASCII_TABLE, filterAscii, type AsciiRow } from "./logic";

export default function AsciiTableTool({ initialInput }: ToolComponentProps) {
  const [query, setQuery] = useState(initialInput ?? "");
  useEffect(() => {
    if (initialInput !== undefined) setQuery(initialInput);
  }, [initialInput]);
  const rows = useMemo(() => filterAscii(query), [query]);

  return (
    <div className="space-y-3">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter by code, char, name… (e.g. 65, 0x41, ESC)"
        spellCheck={false}
        className="h-9 w-full max-w-md rounded-md border border-border bg-surface px-3 text-sm text-foreground focus:border-accent focus:outline-none"
      />

      {rows.length === 0 ? (
        <p className="text-sm text-foreground-muted">No matching characters.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-surface-secondary text-left text-xs uppercase tracking-wide text-foreground-muted">
                <Th>Char</Th>
                <Th>Dec</Th>
                <Th>Hex</Th>
                <Th>Oct</Th>
                <Th>Binary</Th>
                <Th>Name</Th>
                <Th>Description</Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <AsciiRowView key={r.dec} row={r} />
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="text-xs text-foreground-subtle">
        {ASCII_TABLE.length} characters · codes 0–127. Non-printable control codes
        show their mnemonic.
      </p>
    </div>
  );
}

function AsciiRowView({ row }: { row: AsciiRow }) {
  return (
    <tr className="border-t border-border/60 hover:bg-surface-secondary/50">
      <td className="px-3 py-1.5">
        <span
          className={
            row.printable
              ? "font-mono text-base text-foreground"
              : "font-mono text-xs text-foreground-subtle"
          }
        >
          {row.glyph}
        </span>
      </td>
      <Td>{row.dec}</Td>
      <Td>0x{row.hex}</Td>
      <Td>{row.oct}</Td>
      <Td>{row.binary}</Td>
      <td className="px-3 py-1.5 text-foreground">{row.name}</td>
      <td className="px-3 py-1.5 text-foreground-muted">{row.desc}</td>
    </tr>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-3 py-2 font-semibold">{children}</th>;
}

function Td({ children }: { children: React.ReactNode }) {
  return <td className="px-3 py-1.5 font-mono text-foreground-muted">{children}</td>;
}
