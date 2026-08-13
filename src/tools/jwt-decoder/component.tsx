"use client";

import { useEffect, useMemo, useState } from "react";
import { SplitGrid } from "@/components/tool/SplitGrid";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { claimRows, decodeJwt, isExpired } from "./logic";

const EXAMPLE =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFkYSBMb3ZlbGFjZSIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTUxNjIzOTAyMn0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

export default function JwtDecoderTool({ initialInput }: ToolComponentProps) {
  const [token, setToken] = useState(initialInput ?? EXAMPLE);
  const definition = getDefinition("jwt-decoder")!;

  useEffect(() => {
    if (initialInput !== undefined) setToken(initialInput);
  }, [initialInput]);

  const { decoded, error } = useMemo(() => {
    if (!token.trim()) return { decoded: null, error: null as string | null };
    try {
      return { decoded: decodeJwt(token), error: null };
    } catch (e) {
      return { decoded: null, error: e instanceof Error ? e.message : "Invalid JWT" };
    }
  }, [token]);

  const payloadJson = decoded ? JSON.stringify(decoded.payload, null, 2) : "";
  const headerJson = decoded ? JSON.stringify(decoded.header, null, 2) : "";
  const rows = decoded ? claimRows(decoded.payload) : [];
  const expired = decoded ? isExpired(decoded.payload) : false;

  return (
    <div className="flex flex-col gap-4">
      <ToolEditor
        label="JWT"
        value={token}
        onChange={setToken}
        minRows={5}
        placeholder="Paste a JSON Web Token…"
        footer={error ? <span className="text-danger">{error}</span> : undefined}
      />

      <div className="rounded-md border border-border bg-surface-secondary px-3 py-2 text-[11px] text-foreground-muted">
        Decoded locally. The signature is <strong>not</strong> verified, this
        shows the token contents, not that it is trusted.
      </div>

      {decoded && (
        <>
          <SplitGrid leftLabel="Header" rightLabel="Payload">
            <ToolEditor label="Header" value={headerJson} readOnly language="json" minRows={6} />
            <ToolEditor
              label="Payload"
              value={payloadJson}
              readOnly
              language="json"
              minRows={6}
              actions={
                <>
                  <CopyButton size="sm" variant="ghost" value={payloadJson} />
                  <SendToMenu source={definition} value={payloadJson} />
                </>
              }
            />
          </SplitGrid>

          <div className="overflow-hidden rounded-lg border border-border bg-surface">
            <div className="flex items-center justify-between border-b border-border bg-surface-secondary px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
              <span>Claims</span>
              {typeof decoded.payload.exp === "number" && (
                <span className={expired ? "text-danger" : "text-success"}>
                  {expired ? "Expired" : "Not expired"}
                </span>
              )}
            </div>
            {rows.map((r) => (
              <div
                key={r.key}
                className="flex items-center gap-3 border-b border-border/60 px-3 py-1.5 text-sm last:border-0"
              >
                <span className="w-28 shrink-0 font-mono text-[var(--syntax-key)]">
                  {r.key}
                </span>
                <span className="min-w-0 flex-1 truncate font-mono text-foreground">
                  {r.value}
                </span>
                {r.note && (
                  <span className="shrink-0 text-xs text-foreground-subtle">
                    {r.note}
                  </span>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
