"use client";

import { useCallback, useEffect, useState } from "react";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { generateMany, type IdKind } from "./logic";

const KINDS: { id: IdKind; label: string; note: string }[] = [
  { id: "uuid4", label: "UUID v4", note: "Random" },
  { id: "uuid7", label: "UUID v7", note: "Time-sortable" },
  { id: "ulid", label: "ULID", note: "Time-sortable, Base32" },
  { id: "guid", label: "GUID", note: ".NET style, uppercase" },
];

export default function IdGeneratorTool() {
  const [kind, setKind] = useState<IdKind>("uuid4");
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [hyphens, setHyphens] = useState(true);
  const [output, setOutput] = useState("");
  const definition = getDefinition("id-generator")!;

  const isUuid = kind === "uuid4" || kind === "uuid7" || kind === "guid";

  const regenerate = useCallback(() => {
    const ids = generateMany(kind, {
      count,
      uppercase: kind === "guid" ? true : uppercase,
      hyphens: isUuid ? hyphens : undefined,
    });
    setOutput(ids.join("\n"));
  }, [kind, count, uppercase, hyphens, isUuid]);

  useEffect(() => {
    regenerate();
  }, [regenerate]);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[260px_1fr]">
      <div className="flex flex-col gap-4 self-start">
        <div className="grid grid-cols-2 gap-2">
          {KINDS.map((k) => (
            <button
              key={k.id}
              onClick={() => setKind(k.id)}
              className={`rounded-lg border p-2 text-left transition-colors ${
                kind === k.id
                  ? "border-accent bg-accent-muted"
                  : "border-border bg-surface hover:bg-surface-secondary"
              }`}
            >
              <div className="text-sm font-medium text-foreground">{k.label}</div>
              <div className="text-[11px] text-foreground-subtle">{k.note}</div>
            </button>
          ))}
        </div>

        <label className="flex items-center justify-between text-xs text-foreground-muted">
          Count
          <input
            type="number"
            min={1}
            max={10000}
            value={count}
            onChange={(e) => setCount(Math.max(1, Number(e.target.value) || 1))}
            className="h-8 w-24 rounded-md border border-border bg-surface px-2 text-right text-sm text-foreground outline-none focus:border-accent"
          />
        </label>

        {isUuid && kind !== "guid" && (
          <label className="flex items-center gap-2 text-xs text-foreground-muted">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
            />
            Uppercase
          </label>
        )}
        {isUuid && (
          <label className="flex items-center gap-2 text-xs text-foreground-muted">
            <input
              type="checkbox"
              checked={hyphens}
              onChange={(e) => setHyphens(e.target.checked)}
            />
            Hyphens
          </label>
        )}

        <Button variant="primary" onClick={regenerate}>
          Generate
        </Button>
      </div>

      <ToolEditor
        label={`${output ? output.split("\n").length : 0} IDs`}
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
