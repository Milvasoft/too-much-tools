"use client";

import { useEffect, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { ConverterLayout } from "@/components/tool/ConverterLayout";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { aesDecrypt, aesEncrypt } from "./logic";

type Mode = "encrypt" | "decrypt";

export default function AesTool({ initialInput }: ToolComponentProps) {
  const [mode, setMode] = useState<Mode>("encrypt");
  const [password, setPassword] = useState("");
  const [input, setInput] = useState(initialInput ?? "");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const definition = getDefinition("aes")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  useEffect(() => {
    let cancelled = false;
    if (!input || !password) {
      setOutput("");
      setError(null);
      return;
    }
    const run = mode === "encrypt" ? aesEncrypt(input, password) : aesDecrypt(input, password);
    run
      .then((r) => {
        if (!cancelled) {
          setOutput(r);
          setError(null);
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setOutput("");
          setError(e instanceof Error ? e.message : "Failed.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [input, password, mode]);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <div className="inline-flex overflow-hidden rounded-md border border-border">
          {(["encrypt", "decrypt"] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`h-8 px-3 text-sm font-medium capitalize transition-colors ${
                mode === m
                  ? "bg-accent text-accent-foreground"
                  : "bg-surface text-foreground-muted hover:bg-surface-secondary"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Passphrase"
          aria-label="Passphrase"
          className="h-8 flex-1 rounded-md border border-border bg-surface px-3 text-sm text-foreground outline-none focus:border-accent"
        />
      </div>

      <ConverterLayout
        input={
          <ToolEditor
            label={mode === "encrypt" ? "Plaintext" : "Ciphertext (Base64)"}
            value={input}
            onChange={setInput}
            minRows={12}
          />
        }
        output={
          <ToolEditor
            label={mode === "encrypt" ? "Ciphertext (Base64)" : "Plaintext"}
            value={error ? "" : output}
            readOnly
            minRows={12}
            footer={error ? <span className="text-danger">{error}</span> : undefined}
            actions={
              <>
                <CopyButton size="sm" variant="ghost" value={output} />
                <SendToMenu source={definition} value={output} />
              </>
            }
          />
        }
      />
      <p className="mt-2 text-[11px] text-foreground-subtle">
        AES-256-GCM, key derived with PBKDF2 (100k iterations). Encrypted locally;
        keep your passphrase safe — it cannot be recovered.
      </p>
    </div>
  );
}
