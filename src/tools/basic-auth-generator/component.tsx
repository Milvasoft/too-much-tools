"use client";

import { useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { CopyButton } from "@/components/ui/CopyButton";
import { basicAuth } from "./logic";

export default function BasicAuthGeneratorTool(_: ToolComponentProps) {
  void _;
  const [username, setUsername] = useState("Aladdin");
  const [password, setPassword] = useState("open sesame");

  const result = useMemo(() => basicAuth(username, password), [username, password]);

  const rows: [string, string][] = [
    ["Authorization header", result.header],
    ["Credential token", result.token],
    ["curl", result.curl],
  ];

  return (
    <div className="max-w-2xl space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Username</span>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            spellCheck={false}
            className="h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs font-medium text-foreground-muted">Password</span>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            spellCheck={false}
            className="h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </label>
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-surface">
        {rows.map(([label, value]) => (
          <div
            key={label}
            className="group flex items-center gap-3 border-b border-border/60 px-3 py-2 last:border-0"
          >
            <span className="w-40 shrink-0 text-xs text-foreground-subtle">
              {label}
            </span>
            <span className="min-w-0 flex-1 break-all font-mono text-sm text-foreground">
              {value}
            </span>
            <CopyButton
              size="sm"
              variant="ghost"
              value={value}
              className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
            />
          </div>
        ))}
      </div>

      <p className="text-xs text-foreground-subtle">
        Basic auth only base64-encodes credentials (not encryption). Always send
        it over HTTPS.
      </p>
    </div>
  );
}
