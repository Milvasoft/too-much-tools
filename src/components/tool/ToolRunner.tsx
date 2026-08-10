"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { getEntry } from "@/lib/registry";
import { preferences } from "@/lib/preferences/store";
import { consumeTransfer } from "@/lib/transfer/transfer";
import { ToolErrorBoundary } from "./ToolErrorBoundary";

/**
 * Client wrapper that (1) records the tool in "recently used", (2) consumes any
 * staged "Send To" payload as the tool's initial input, and (3) lazily loads
 * the tool's component so its code (and heavy libs) are only downloaded when the
 * tool is actually opened.
 *
 * Takes only the tool id (a serializable string) — the registry, including the
 * `load` thunks, is resolved on the client. Functions cannot be passed across
 * the server/client boundary.
 */
export function ToolRunner({ toolId }: { toolId: string }) {
  const id = toolId;
  const entry = getEntry(toolId);
  const [initialInput, setInitialInput] = useState<string | undefined>(undefined);

  useEffect(() => {
    preferences.recordRecent(id);
    const staged = consumeTransfer(id);
    if (staged) setInitialInput(staged.value);
  }, [id]);

  const Component = useMemo(
    () =>
      dynamic(entry!.load, {
        ssr: false, // tools are interactive/browser-only (CodeMirror, workers…)
        loading: () => (
          <div className="rounded-lg border border-border bg-surface p-6 text-sm text-foreground-muted">
            Loading tool…
          </div>
        ),
      }),
    [entry],
  );

  if (!entry) return null;
  return (
    <ToolErrorBoundary key={id}>
      <Component initialInput={initialInput} />
    </ToolErrorBoundary>
  );
}
