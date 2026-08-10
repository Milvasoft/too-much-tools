"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { stageTransfer } from "@/lib/transfer/transfer";
import { detectContent } from "./logic";

const FALLBACK_TOOLS = ["string-length", "text-compare", "case-converter", "escape"];

export default function SmartPasteTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "");
  const router = useRouter();

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const detections = useMemo(() => detectContent(input), [input]);

  const openIn = (toolId: string) => {
    stageTransfer({ toolId, value: input });
    router.push(`/tools/${toolId}`);
  };

  const ToolButton = ({ id }: { id: string }) => {
    const def = getDefinition(id);
    if (!def) return null;
    return (
      <button
        onClick={() => openIn(id)}
        className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-accent hover:bg-accent-muted"
      >
        {def.name} →
      </button>
    );
  };

  return (
    <div className="mx-auto max-w-3xl">
      <ToolEditor
        label="Paste anything"
        value={input}
        onChange={setInput}
        minRows={10}
        placeholder="Paste a JWT, JSON, SQL, XML, a URL, a timestamp…"
      />

      <div className="mt-4">
        {!input.trim() ? (
          <p className="text-sm text-foreground-subtle">
            Paste something above and it&apos;ll be identified automatically —
            then jump straight to the right tool.
          </p>
        ) : detections.length === 0 ? (
          <div className="rounded-lg border border-border bg-surface p-4">
            <p className="text-sm text-foreground">
              Couldn&apos;t recognize the format — treat it as plain text:
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {FALLBACK_TOOLS.map((id) => (
                <ToolButton key={id} id={id} />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {detections.map((d, i) => (
              <div
                key={d.type}
                className={`rounded-lg border p-4 ${
                  i === 0 ? "border-accent bg-accent-muted" : "border-border bg-surface"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-foreground">
                    {i === 0 ? "Detected: " : "Also looks like: "}
                    {d.label}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-foreground-muted">{d.note}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {d.toolIds.map((id) => (
                    <ToolButton key={id} id={id} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
