"use client";

import { useEffect, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { HASH_ALGOS, hash, hmac, type HashAlgo } from "./logic";

export default function HashGeneratorTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "");
  const [algo, setAlgo] = useState<HashAlgo>("SHA-256");
  const [useHmac, setUseHmac] = useState(false);
  const [key, setKey] = useState("");
  const [output, setOutput] = useState("");
  const definition = getDefinition("hash-generator")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  useEffect(() => {
    let cancelled = false;
    if (!input) {
      setOutput("");
      return;
    }
    const compute = useHmac ? hmac(input, key, algo) : hash(input, algo);
    compute.then((h) => !cancelled && setOutput(h)).catch(() => !cancelled && setOutput(""));
    return () => {
      cancelled = true;
    };
  }, [input, algo, useHmac, key]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
          Algorithm
          <select
            value={algo}
            onChange={(e) => setAlgo(e.target.value as HashAlgo)}
            className="h-8 rounded-md border border-border bg-surface px-2 text-sm outline-none"
          >
            {HASH_ALGOS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
          <input
            type="checkbox"
            checked={useHmac}
            onChange={(e) => setUseHmac(e.target.checked)}
          />
          HMAC
        </label>
        {useHmac && (
          <input
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Secret key"
            aria-label="HMAC key"
            className="h-8 flex-1 rounded-md border border-border bg-surface px-2 font-mono text-sm text-foreground outline-none focus:border-accent"
          />
        )}
      </div>

      <ToolEditor
        label="Input"
        value={input}
        onChange={setInput}
        minRows={6}
        placeholder="Text to hash…"
      />

      <div className="overflow-hidden rounded-lg border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border bg-surface-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
          <span>
            {useHmac ? "HMAC" : "Digest"} · {algo}{" "}
            {output ? `· ${output.length * 4} bits` : ""}
          </span>
          <div className="flex items-center gap-1">
            <CopyButton size="sm" variant="ghost" value={output} />
            <SendToMenu source={definition} value={output} />
          </div>
        </div>
        <pre className="overflow-auto break-all px-3 py-3 font-mono text-sm text-foreground">
          {output || <span className="text-foreground-subtle">—</span>}
        </pre>
      </div>

      <p className="text-[11px] text-foreground-subtle">
        Computed locally with Web Crypto. MD5 is not offered (unsupported by Web
        Crypto and cryptographically broken).
      </p>
    </div>
  );
}
