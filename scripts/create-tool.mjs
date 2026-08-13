#!/usr/bin/env node
/**
 * Scaffold a new tool and register it.
 *
 *   pnpm create-tool <tool-id> ["Display Name"] [category]
 *
 * Creates src/tools/<tool-id>/{definition,logic,logic.test,component}.ts(x)
 * and inserts the import + registry entry into src/tools/registry.ts.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const [, , idArg, nameArg, categoryArg] = process.argv;

if (!idArg || !/^[a-z0-9-]+$/.test(idArg)) {
  console.error(
    'Usage: pnpm create-tool <tool-id> ["Display Name"] [category]\n' +
      "tool-id must be lowercase kebab-case.",
  );
  process.exit(1);
}

const id = idArg;
const name = nameArg || id.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
const category = categoryArg || "devutils";
const pascal = id.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());

const dir = join(root, "src", "tools", id);
if (existsSync(dir)) {
  console.error(`Tool "${id}" already exists at ${dir}`);
  process.exit(1);
}
mkdirSync(dir, { recursive: true });

writeFileSync(
  join(dir, "definition.ts"),
  `import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "${id}",
  name: "${name}",
  description: "TODO: one-sentence description of what this tool does.",
  category: "${category}",
  keywords: ["${id.split("-").join('", "')}"],
  execution: "local",
  inputType: "text",
  outputType: "text",
});
`,
);

writeFileSync(
  join(dir, "logic.ts"),
  `/** Pure, testable transformation logic for the ${name} tool. */
export function transform(input: string): string {
  // TODO: implement
  return input;
}
`,
);

writeFileSync(
  join(dir, "logic.test.ts"),
  `import { describe, expect, it } from "vitest";
import { transform } from "./logic";

describe("${id}", () => {
  it("passes input through by default", () => {
    expect(transform("hello")).toBe("hello");
  });
});
`,
);

writeFileSync(
  join(dir, "component.tsx"),
  `"use client";

import { useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { transform } from "./logic";

export default function ${pascal}Tool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? "");
  const definition = getDefinition("${id}")!;
  const output = useMemo(() => transform(input), [input]);

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
      <ToolEditor label="Input" value={input} onChange={setInput} minRows={16} />
      <ToolEditor
        label="Output"
        value={output}
        readOnly
        minRows={16}
        actions={
          <>
            <CopyButton size="sm" variant="ghost" value={output} />
            <SendToMenu source={definition} value={output} />
          </>
        }
      />
    </div>
  );
}
`,
);

writeFileSync(
  join(dir, "content.ts"),
  `import { defineContent } from "@/lib/tool-sdk";

/**
 * The written half of the tool page. The tool UI is client-only, so this is the
 * entire indexable body of /tools/${id}: write it properly, the tests in
 * src/lib/content/content.test.ts enforce lengths, uniqueness and word count.
 * Run \`pnpm generate:content\` after creating this file.
 */
export default defineContent({
  // <title> minus the site name, 8-45 characters, keyword first.
  title: "TODO: ${name}",
  // 110-170 characters, one concrete sentence.
  metaDescription: "TODO: what this tool does and what the user gets back.",
  // H2 opening the written section, unique across the site.
  heading: "TODO: a specific heading for this tool",
  // 60-90 words: what it does, when you reach for it, why local matters here.
  intro: "TODO",
  steps: ["TODO: first step.", "TODO: second step.", "TODO: third step."],
  notes: ["TODO: an optional paragraph about formats, limits or gotchas."],
  faq: [
    { question: "TODO?", answer: "TODO: 25-45 words, unique across the site." },
    { question: "TODO?", answer: "TODO" },
    { question: "TODO?", answer: "TODO" },
  ],
  related: [],
});
`,
);

// Register in src/tools/registry.ts
const registryPath = join(root, "src", "tools", "registry.ts");
let registry = readFileSync(registryPath, "utf8");

const importLine = `import ${pascal} from "./${id}/definition";`;
if (!registry.includes(importLine)) {
  registry = registry.replace(
    /(import .*\/definition";\n)(?![\s\S]*import .*\/definition";)/,
    `$1${importLine}\n`,
  );
}

const entryLine = `  { definition: ${pascal}, load: () => import("./${id}/component") },`;
registry = registry.replace(/(\n\];\s*)$/, `\n${entryLine}$1`);

writeFileSync(registryPath, registry);

console.log(`✓ Created src/tools/${id}/ and registered it.`);
console.log("  Next: fill in definition.ts, logic.ts, component.tsx and content.ts,");
console.log("  then run `pnpm generate:content` so the page content is picked up.");
