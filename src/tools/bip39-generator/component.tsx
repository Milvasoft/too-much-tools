"use client";

import { useCallback, useEffect, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import {
  bytesToHex,
  generateMnemonic,
  mnemonicToEntropy,
  mnemonicToSeed,
  validateMnemonic,
} from "./logic";

const STRENGTHS: { words: number; bits: number }[] = [
  { words: 12, bits: 128 },
  { words: 15, bits: 160 },
  { words: 18, bits: 192 },
  { words: 21, bits: 224 },
  { words: 24, bits: 256 },
];

export default function Bip39GeneratorTool(_: ToolComponentProps) {
  void _;
  const [bits, setBits] = useState(128);
  const [mnemonic, setMnemonic] = useState("");
  const [entropyHex, setEntropyHex] = useState("");
  const [passphrase, setPassphrase] = useState("");
  const [seedHex, setSeedHex] = useState("");

  const [check, setCheck] = useState("");
  const [checkState, setCheckState] = useState<null | boolean>(null);

  const regenerate = useCallback(async (strength: number) => {
    const m = await generateMnemonic(strength);
    setMnemonic(m);
  }, []);

  useEffect(() => {
    regenerate(bits);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep entropy + seed in sync with the current mnemonic and passphrase.
  useEffect(() => {
    let alive = true;
    (async () => {
      if (!mnemonic) return;
      try {
        const entropy = await mnemonicToEntropy(mnemonic);
        const seed = await mnemonicToSeed(mnemonic, passphrase);
        if (!alive) return;
        setEntropyHex(bytesToHex(entropy));
        setSeedHex(bytesToHex(seed));
      } catch {
        if (!alive) return;
        setEntropyHex("");
        setSeedHex("");
      }
    })();
    return () => {
      alive = false;
    };
  }, [mnemonic, passphrase]);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!check.trim()) {
        setCheckState(null);
        return;
      }
      const ok = await validateMnemonic(check);
      if (alive) setCheckState(ok);
    })();
    return () => {
      alive = false;
    };
  }, [check]);

  return (
    <div className="max-w-2xl space-y-5">
      <section className="space-y-3">
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-foreground-muted">Length</span>
            <select
              value={bits}
              onChange={(e) => {
                const b = Number(e.target.value);
                setBits(b);
                regenerate(b);
              }}
              className="h-9 w-40 rounded-md border border-border bg-surface px-2 text-sm text-foreground focus:border-accent focus:outline-none"
            >
              {STRENGTHS.map((s) => (
                <option key={s.bits} value={s.bits}>
                  {s.words} words ({s.bits}-bit)
                </option>
              ))}
            </select>
          </label>
          <Button variant="primary" onClick={() => regenerate(bits)}>
            Generate new
          </Button>
        </div>

        <div className="rounded-lg border border-border bg-surface p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs uppercase tracking-wide text-foreground-subtle">
              Mnemonic
            </span>
            <CopyButton size="sm" variant="ghost" value={mnemonic} />
          </div>
          <p className="font-mono text-base leading-relaxed text-foreground">
            {mnemonic}
          </p>
        </div>

        <Field label="Entropy (hex)" value={entropyHex} />

        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">
            Passphrase (optional, BIP39 &quot;25th word&quot;)
          </span>
          <input
            value={passphrase}
            onChange={(e) => setPassphrase(e.target.value)}
            spellCheck={false}
            className="h-9 w-full rounded-md border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>

        <Field label="Seed (hex, 512-bit)" value={seedHex} mono wrap />
      </section>

      <section className="space-y-2 border-t border-border pt-4">
        <span className="text-xs font-medium text-foreground-muted">
          Validate a mnemonic
        </span>
        <textarea
          value={check}
          onChange={(e) => setCheck(e.target.value)}
          spellCheck={false}
          rows={2}
          placeholder="Paste a mnemonic to check its checksum…"
          className="w-full resize-y rounded-md border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
        />
        {checkState !== null && (
          <p className={`text-sm ${checkState ? "text-success" : "text-danger"}`}>
            {checkState ? "Valid mnemonic ✓" : "Invalid — wrong words or checksum."}
          </p>
        )}
      </section>

      <p className="text-xs text-foreground-subtle">
        Generated locally with the Web Crypto API. Still, never enter a mnemonic
        that protects real funds into any website.
      </p>
    </div>
  );
}

function Field({
  label,
  value,
  wrap,
}: {
  label: string;
  value: string;
  mono?: boolean;
  wrap?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-surface">
      <div className="flex items-center gap-3 px-3 py-2">
        <span className="w-40 shrink-0 text-xs text-foreground-subtle">{label}</span>
        <span
          className={`min-w-0 flex-1 font-mono text-sm text-foreground ${
            wrap ? "break-all" : "truncate"
          }`}
        >
          {value || "—"}
        </span>
        <CopyButton
          size="sm"
          variant="ghost"
          value={value}
          className="shrink-0"
        />
      </div>
    </div>
  );
}
