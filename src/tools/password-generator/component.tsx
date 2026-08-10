"use client";

import { useCallback, useEffect, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import {
  estimateEntropyBits,
  generateKey,
  generatePassword,
  type KeyEncoding,
  type PasswordOptions,
} from "./logic";

type Mode = "password" | "key";

export default function PasswordGeneratorTool(_props: ToolComponentProps) {
  const [mode, setMode] = useState<Mode>("password");
  const [opts, setOpts] = useState<PasswordOptions>({
    length: 20,
    lowercase: true,
    uppercase: true,
    digits: true,
    symbols: true,
    avoidAmbiguous: false,
  });
  const [count, setCount] = useState(5);
  const [bits, setBits] = useState(256);
  const [encoding, setEncoding] = useState<KeyEncoding>("hex");
  const [output, setOutput] = useState("");
  const definition = getDefinition("password-generator")!;

  const regenerate = useCallback(() => {
    try {
      const lines: string[] = [];
      for (let i = 0; i < Math.max(1, Math.min(count, 500)); i++) {
        lines.push(mode === "password" ? generatePassword(opts) : generateKey(bits, encoding));
      }
      setOutput(lines.join("\n"));
    } catch (e) {
      setOutput(e instanceof Error ? e.message : "Failed.");
    }
  }, [mode, opts, count, bits, encoding]);

  useEffect(() => {
    regenerate();
  }, [regenerate]);

  const toggle = (key: keyof PasswordOptions) =>
    setOpts((o) => ({ ...o, [key]: !o[key] }));

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[300px_1fr]">
      <div className="flex flex-col gap-4 self-start">
        <div className="inline-flex overflow-hidden rounded-md border border-border">
          {(["password", "key"] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`h-8 flex-1 px-3 text-sm font-medium capitalize transition-colors ${
                mode === m
                  ? "bg-accent text-accent-foreground"
                  : "bg-surface text-foreground-muted hover:bg-surface-secondary"
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {mode === "password" ? (
          <>
            <label className="flex items-center justify-between text-xs text-foreground-muted">
              Length: <span className="font-mono text-foreground">{opts.length}</span>
            </label>
            <input
              type="range"
              min={4}
              max={64}
              value={opts.length}
              onChange={(e) => setOpts((o) => ({ ...o, length: Number(e.target.value) }))}
            />
            {(
              [
                ["lowercase", "Lowercase (a-z)"],
                ["uppercase", "Uppercase (A-Z)"],
                ["digits", "Digits (0-9)"],
                ["symbols", "Symbols (!@#…)"],
                ["avoidAmbiguous", "Avoid ambiguous (Il1O0)"],
              ] as [keyof PasswordOptions, string][]
            ).map(([key, label]) => (
              <label key={key} className="flex items-center gap-2 text-xs text-foreground-muted">
                <input type="checkbox" checked={!!opts[key]} onChange={() => toggle(key)} />
                {label}
              </label>
            ))}
            <p className="text-[11px] text-foreground-subtle">
              ~{estimateEntropyBits(opts)} bits of entropy each
            </p>
          </>
        ) : (
          <>
            <label className="flex items-center justify-between text-xs text-foreground-muted">
              Size
              <select
                value={bits}
                onChange={(e) => setBits(Number(e.target.value))}
                className="h-8 rounded-md border border-border bg-surface px-2 text-sm outline-none"
              >
                {[128, 192, 256, 384, 512].map((b) => (
                  <option key={b} value={b}>
                    {b}-bit
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-center justify-between text-xs text-foreground-muted">
              Encoding
              <select
                value={encoding}
                onChange={(e) => setEncoding(e.target.value as KeyEncoding)}
                className="h-8 rounded-md border border-border bg-surface px-2 text-sm outline-none"
              >
                <option value="hex">Hex</option>
                <option value="base64">Base64</option>
                <option value="base64url">Base64URL</option>
              </select>
            </label>
          </>
        )}

        <label className="flex items-center justify-between text-xs text-foreground-muted">
          Count
          <input
            type="number"
            min={1}
            max={500}
            value={count}
            onChange={(e) => setCount(Math.max(1, Number(e.target.value) || 1))}
            className="h-8 w-24 rounded-md border border-border bg-surface px-2 text-right text-sm outline-none"
          />
        </label>

        <Button variant="primary" onClick={regenerate}>
          Generate
        </Button>
      </div>

      <ToolEditor
        label={`${output ? output.split("\n").length : 0} generated`}
        value={output}
        readOnly
        lineNumbers
        minRows={16}
        actions={
          <>
            <CopyButton size="sm" variant="ghost" value={output} label="Copy all" />
            <SendToMenu source={definition} value={output} />
          </>
        }
      />
    </div>
  );
}
