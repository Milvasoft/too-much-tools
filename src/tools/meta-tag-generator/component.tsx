"use client";

import { useMemo, useState } from "react";
import { SplitGrid } from "@/components/tool/SplitGrid";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { generateMetaTags, type MetaInput } from "./logic";

const FIELDS: { key: keyof MetaInput; label: string; placeholder: string }[] = [
  { key: "title", label: "Title", placeholder: "Too Much Tools" },
  { key: "description", label: "Description", placeholder: "Local-first dev utilities" },
  { key: "url", label: "URL", placeholder: "https://toomuch.tools" },
  { key: "image", label: "Image URL", placeholder: "https://toomuch.tools/og.png" },
  { key: "siteName", label: "Site name", placeholder: "Too Much Tools" },
  { key: "type", label: "OG type", placeholder: "website" },
  { key: "twitterSite", label: "Twitter @site", placeholder: "@toomuchtools" },
  { key: "themeColor", label: "Theme color", placeholder: "#1f6feb" },
  { key: "keywords", label: "Keywords", placeholder: "json, regex, tools" },
];

export default function MetaTagGeneratorTool(_: ToolComponentProps) {
  void _;
  const [meta, setMeta] = useState<MetaInput>({
    title: "Too Much Tools",
    description: "Developer utilities that run locally in your browser.",
    url: "https://toomuch.tools",
  });
  const definition = getDefinition("meta-tag-generator")!;

  const output = useMemo(() => generateMetaTags(meta), [meta]);

  return (
    <SplitGrid leftLabel="Fields" rightLabel="Output">
      <div className="space-y-2.5">
        {FIELDS.map((f) => (
          <label key={f.key} className="flex flex-col gap-1">
            <span className="text-xs font-medium text-foreground-muted">{f.label}</span>
            <input
              value={meta[f.key] ?? ""}
              onChange={(e) => setMeta((m) => ({ ...m, [f.key]: e.target.value }))}
              placeholder={f.placeholder}
              spellCheck={false}
              className="h-9 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground focus:border-accent focus:outline-none"
            />
          </label>
        ))}
      </div>

      <ToolEditor
        label="Meta tags"
        value={output}
        readOnly
        language="xml"
        lineNumbers
        minRows={20}
        actions={
          <>
            <CopyButton size="sm" variant="ghost" value={output} />
            <SendToMenu source={definition} value={output} />
          </>
        }
      />
    </SplitGrid>
  );
}
