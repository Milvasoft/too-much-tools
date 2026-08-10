import type { ToolDataType, ToolDefinition } from "@/lib/tool-sdk";
import { getAllDefinitions } from "./index";

/**
 * Whether a tool that accepts `target` should receive an output of type
 * `source`. Kept intentionally strict so the "Send To" menu only lists
 * meaningful destinations — no nonsensical entries.
 *
 * Rules:
 *  - exact type match (json → json tools, sql → sql tools, …);
 *  - a small set of curated, genuinely useful coercions.
 *
 * We deliberately do NOT treat every text-input tool as a universal target:
 * many tools share `inputType: "text"` but expect a *specific* kind of text
 * (a password to hash, words to case-convert), so a blanket "anything → text"
 * rule produced a lot of noise.
 */
const COERCIONS: Partial<Record<ToolDataType, ToolDataType[]>> = {
  // target : acceptable source types (besides the exact match)
  json: ["jwt"], // a decoded JWT payload is JSON
  markdown: ["html"], // HTML can be converted to Markdown en route
  text: ["markdown", "url", "base64", "jwt"], // plain-text views of textual outputs
};

function accepts(target: ToolDataType, source: ToolDataType): boolean {
  if (target === source) return true;
  return COERCIONS[target]?.includes(source) ?? false;
}

/**
 * Given the tool the user is currently in (its `outputType`), return the tools
 * that can meaningfully receive that output. The source tool is excluded, and
 * server tools are still eligible (compatibility is about data, not execution).
 */
export function getSendToTargets(source: ToolDefinition): ToolDefinition[] {
  const outputType = source.outputType;
  if (!outputType) return [];

  return getAllDefinitions()
    .filter((d) => d.id !== source.id)
    .filter((d) => d.inputType !== undefined && accepts(d.inputType, outputType))
    .sort((a, b) => a.name.localeCompare(b.name));
}
