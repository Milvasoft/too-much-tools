"use client";

import { useEffect, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { hashPassword, verifyPassword } from "./logic";

type Tab = "hash" | "verify";

export default function BcryptTool(_: ToolComponentProps) {
  void _;
  const [tab, setTab] = useState<Tab>("hash");

  // Hash tab
  const [password, setPassword] = useState("");
  const [cost, setCost] = useState(10);
  const [hash, setHash] = useState("");
  const [hashing, setHashing] = useState(false);

  // Verify tab
  const [vPassword, setVPassword] = useState("");
  const [vHash, setVHash] = useState("");
  const [match, setMatch] = useState<null | boolean>(null);

  const runHash = async () => {
    setHashing(true);
    try {
      setHash(await hashPassword(password, cost));
    } finally {
      setHashing(false);
    }
  };

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!vPassword || !vHash.trim()) {
        setMatch(null);
        return;
      }
      const ok = await verifyPassword(vPassword, vHash);
      if (alive) setMatch(ok);
    })();
    return () => {
      alive = false;
    };
  }, [vPassword, vHash]);

  return (
    <div className="max-w-2xl space-y-4">
      <div className="inline-flex overflow-hidden rounded-md border border-border">
        {(["hash", "verify"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`h-8 px-4 text-sm font-medium capitalize transition-colors ${
              tab === t
                ? "bg-accent text-accent-foreground"
                : "bg-surface text-foreground-muted hover:bg-surface-secondary"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "hash" ? (
        <div className="space-y-3">
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-foreground-muted">Password</span>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              spellCheck={false}
              autoComplete="off"
              className="h-10 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-foreground-muted">
              Cost factor: {cost} ({2 ** cost} rounds)
            </span>
            <input
              type="range"
              min={4}
              max={15}
              value={cost}
              onChange={(e) => setCost(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </label>

          <Button variant="primary" onClick={runHash} disabled={hashing || !password}>
            {hashing ? "Hashing…" : "Hash"}
          </Button>

          {hash && (
            <div className="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2">
              <span className="min-w-0 flex-1 break-all font-mono text-sm text-foreground">
                {hash}
              </span>
              <CopyButton size="sm" variant="ghost" value={hash} />
            </div>
          )}
          <p className="text-xs text-foreground-subtle">
            Higher cost is slower to compute and to attack. Each hash includes its
            own random salt, so hashing the same password twice differs.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-foreground-muted">Password</span>
            <input
              value={vPassword}
              onChange={(e) => setVPassword(e.target.value)}
              spellCheck={false}
              autoComplete="off"
              className="h-10 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-foreground-muted">Bcrypt hash</span>
            <input
              value={vHash}
              onChange={(e) => setVHash(e.target.value)}
              spellCheck={false}
              placeholder="$2b$10$…"
              className="h-10 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground focus:border-accent focus:outline-none"
            />
          </label>
          {match !== null && (
            <p className={`text-sm ${match ? "text-success" : "text-danger"}`}>
              {match ? "Password matches the hash ✓" : "No match."}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
