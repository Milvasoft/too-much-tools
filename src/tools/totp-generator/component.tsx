"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import {
  base32Decode,
  base32Encode,
  otpauthUri,
  randomSecret,
  totp,
  type OtpAlgorithm,
} from "./logic";

const ALGORITHMS: OtpAlgorithm[] = ["SHA-1", "SHA-256", "SHA-512"];

export default function TotpGeneratorTool(_: ToolComponentProps) {
  void _;
  const [secret, setSecret] = useState("");
  const [digits, setDigits] = useState(6);
  const [period, setPeriod] = useState(30);
  const [algorithm, setAlgorithm] = useState<OtpAlgorithm>("SHA-1");

  const [code, setCode] = useState("");
  const [remaining, setRemaining] = useState(period);
  const [error, setError] = useState<string | null>(null);
  const [qr, setQr] = useState("");

  const [check, setCheck] = useState("");
  const [checkState, setCheckState] = useState<null | boolean>(null);

  // Generate a secret on first mount.
  useEffect(() => {
    setSecret(base32Encode(randomSecret(20)));
  }, []);

  const secretBytes = useMemo(() => {
    try {
      return secret.trim() ? base32Decode(secret) : null;
    } catch {
      return null;
    }
  }, [secret]);

  const refresh = useCallback(async () => {
    if (!secretBytes) {
      setError(secret.trim() ? "Invalid base32 secret." : null);
      setCode("");
      return;
    }
    setError(null);
    try {
      const r = await totp(secretBytes, { digits, period, algorithm });
      setCode(r.code);
      setRemaining(r.secondsRemaining);
    } catch {
      setError("Could not compute code.");
    }
  }, [secretBytes, secret, digits, period, algorithm]);

  // Tick every second.
  useEffect(() => {
    refresh();
    const id = setInterval(refresh, 1000);
    return () => clearInterval(id);
  }, [refresh]);

  // Build the otpauth URI + QR whenever inputs change.
  const uri = useMemo(
    () => (secret.trim() ? otpauthUri(secret, { digits, period, algorithm }) : ""),
    [secret, digits, period, algorithm],
  );
  useEffect(() => {
    let alive = true;
    if (!uri) {
      setQr("");
      return;
    }
    QRCode.toDataURL(uri, { margin: 1, width: 180 })
      .then((url) => alive && setQr(url))
      .catch(() => alive && setQr(""));
    return () => {
      alive = false;
    };
  }, [uri]);

  // Validate a code against the current and previous time window.
  useEffect(() => {
    let alive = true;
    (async () => {
      if (!check.trim() || !secretBytes) {
        setCheckState(null);
        return;
      }
      const now = Date.now() / 1000;
      const current = await totp(secretBytes, { digits, period, algorithm, now });
      const prev = await totp(secretBytes, {
        digits,
        period,
        algorithm,
        now: now - period,
      });
      const entered = check.trim();
      if (alive) setCheckState(entered === current.code || entered === prev.code);
    })();
    return () => {
      alive = false;
    };
  }, [check, code, secretBytes, digits, period, algorithm]);

  return (
    <div className="max-w-2xl space-y-5">
      <section className="space-y-3">
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">
            Secret (base32)
          </span>
          <div className="flex gap-2">
            <input
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              spellCheck={false}
              className="h-10 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
            />
            <Button
              variant="secondary"
              className="h-10 shrink-0"
              onClick={() => setSecret(base32Encode(randomSecret(20)))}
            >
              Random
            </Button>
          </div>
        </label>

        <div className="flex flex-wrap gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-foreground-muted">Digits</span>
            <select
              value={digits}
              onChange={(e) => setDigits(Number(e.target.value))}
              className="h-9 w-24 rounded-md border border-border bg-surface px-2 text-sm text-foreground focus:border-accent focus:outline-none"
            >
              {[6, 7, 8].map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-foreground-muted">Period (s)</span>
            <select
              value={period}
              onChange={(e) => setPeriod(Number(e.target.value))}
              className="h-9 w-24 rounded-md border border-border bg-surface px-2 text-sm text-foreground focus:border-accent focus:outline-none"
            >
              {[30, 60].map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-foreground-muted">Algorithm</span>
            <select
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value as OtpAlgorithm)}
              className="h-9 w-28 rounded-md border border-border bg-surface px-2 text-sm text-foreground focus:border-accent focus:outline-none"
            >
              {ALGORITHMS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {error ? (
        <p className="text-sm text-danger">{error}</p>
      ) : (
        <section className="flex flex-wrap items-center gap-6 rounded-lg border border-border bg-surface p-4">
          <div>
            <div className="text-xs uppercase tracking-wide text-foreground-subtle">
              Current code
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-3xl tracking-widest text-foreground">
                {code || "------"}
              </span>
              <CopyButton size="sm" variant="ghost" value={code} />
            </div>
            <div className="mt-1 text-xs text-foreground-muted">
              Refreshes in {remaining}s
            </div>
          </div>
          {qr && (
            <div className="ml-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qr}
                alt="otpauth QR code"
                width={140}
                height={140}
                className="rounded-md border border-border bg-white p-1"
              />
            </div>
          )}
        </section>
      )}

      {uri && (
        <div className="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2">
          <span className="w-24 shrink-0 text-xs text-foreground-subtle">otpauth URI</span>
          <span className="min-w-0 flex-1 truncate font-mono text-xs text-foreground">
            {uri}
          </span>
          <CopyButton size="sm" variant="ghost" value={uri} />
        </div>
      )}

      <section className="space-y-2 border-t border-border pt-4">
        <span className="text-xs font-medium text-foreground-muted">Validate a code</span>
        <input
          value={check}
          onChange={(e) => setCheck(e.target.value)}
          spellCheck={false}
          inputMode="numeric"
          placeholder="Enter a 6-digit code…"
          className="h-10 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
        />
        {checkState !== null && (
          <p className={`text-sm ${checkState ? "text-success" : "text-danger"}`}>
            {checkState ? "Valid — matches the current window ✓" : "Does not match."}
          </p>
        )}
      </section>
    </div>
  );
}
