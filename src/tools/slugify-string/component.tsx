"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { slugify } from "./logic";

export default function SlugifyStringTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "Hello World! Àéîõü");
  const [separator, setSeparator] = useState("-");
  const [lowercase, setLowercase] = useState(true);
  const definition = getDefinition("slugify-string")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const slug = useMemo(
    () => slugify(input, { separator, lowercase }),
    [input, separator, lowercase],
  );

  return (
    <div className="max-w-2xl space-y-4">
      <label className="flex flex-col gap-1">
        <span className="text-xs font-medium text-foreground-muted">Text</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          className="h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground focus:border-accent focus:outline-none"
        />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-foreground-muted">
          Separator
          <select
            value={separator}
            onChange={(e) => setSeparator(e.target.value)}
            className="h-8 rounded-md border border-border bg-surface px-2 text-sm text-foreground focus:border-accent focus:outline-none"
          >
            <option value="-">- (hyphen)</option>
            <option value="_">_ (underscore)</option>
            <option value=".">. (dot)</option>
          </select>
        </label>
        <label className="flex items-center gap-1.5 text-sm text-foreground-muted">
          <input
            type="checkbox"
            checked={lowercase}
            onChange={(e) => setLowercase(e.target.checked)}
          />
          Lowercase
        </label>
      </div>

      <div className="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-3">
        <span className="min-w-0 flex-1 break-all font-mono text-base text-foreground">
          {slug || <span className="text-foreground-subtle">—</span>}
        </span>
        <CopyButton size="sm" variant="ghost" value={slug} />
        <SendToMenu source={definition} value={slug} />
      </div>
    </div>
  );
}
