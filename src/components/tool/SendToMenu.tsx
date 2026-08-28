"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { ToolDataType, ToolDefinition } from "@/lib/tool-sdk";
import { getSendToTargets } from "@/lib/registry";
import { stageTransfer } from "@/lib/transfer/transfer";
import { Button } from "@/components/ui/Button";

/**
 * "Send To", hands the current tool's output to a compatible tool. Targets are
 * computed from the type system (registry), so this tool has no idea which
 * other tools exist. The payload travels in-memory (never the URL) and is
 * consumed once by the destination after navigation.
 */
export function SendToMenu({
  source,
  value,
  outputType,
}: {
  source: ToolDefinition;
  value: string;
  /** Override the source's static output type (for tools whose output format is chosen at runtime). */
  outputType?: ToolDataType;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const effectiveType = outputType ?? source.outputType;
  const targets = useMemo(
    () => getSendToTargets(source, effectiveType),
    [source, effectiveType],
  );

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (targets.length === 0) return null;

  const send = (target: ToolDefinition) => {
    stageTransfer({
      toolId: target.id,
      value,
      sourceType: effectiveType,
      sourceToolId: source.id,
    });
    setOpen(false);
    router.push(`/tools/${target.id}`);
  };

  return (
    <div className="relative" ref={ref}>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => setOpen((v) => !v)}
        disabled={!value}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        Send to →
      </Button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 z-30 mt-1 max-h-72 w-60 overflow-auto rounded-lg border border-border bg-surface-elevated py-1 shadow-lg"
        >
          <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-foreground-subtle">
            Compatible tools
          </div>
          {targets.map((t) => (
            <button
              key={t.id}
              role="menuitem"
              onClick={() => send(t)}
              className="flex w-full flex-col items-start px-3 py-1.5 text-left transition-colors hover:bg-surface-secondary"
            >
              <span className="text-sm text-foreground">{t.name}</span>
              <span className="truncate text-xs text-foreground-subtle">
                {t.description}
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
