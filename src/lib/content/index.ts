import type { ToolContent, ToolDefinition } from "@/lib/tool-sdk";
import {
  getAllDefinitions,
  getDefinition,
  getDefinitionsByCategory,
} from "@/lib/registry";
import { TOOL_CONTENT } from "./registry";

export type { CategoryContent } from "./categories";
export { CATEGORY_CONTENT, getCategoryContent } from "./categories";

/**
 * Page content for a tool, or undefined if it has not been written yet.
 *
 * Server Components only. The registry statically imports every tool's prose,
 * which is fine on the server and would be dead weight in the client bundle.
 */
export function getToolContent(id: string): ToolContent | undefined {
  return TOOL_CONTENT[id];
}

export function getToolIdsWithContent(): string[] {
  return Object.keys(TOOL_CONTENT);
}

/**
 * Tools to link to from a tool page. Uses the hand-picked `related` ids first,
 * then fills up from the same category so every page links out even when its
 * content has not been written yet.
 *
 * Internal links are the point here: without them the tool pages form a flat
 * set of leaves reachable only from the sidebar.
 */
export function getRelatedDefinitions(id: string, limit = 4): ToolDefinition[] {
  const picked: ToolDefinition[] = [];
  const seen = new Set<string>([id]);

  const push = (def: ToolDefinition | undefined) => {
    if (!def || seen.has(def.id) || picked.length >= limit) return;
    seen.add(def.id);
    picked.push(def);
  };

  for (const relatedId of getToolContent(id)?.related ?? [])
    push(getDefinition(relatedId));

  const self = getDefinition(id);
  if (self) for (const def of getDefinitionsByCategory(self.category)) push(def);

  for (const def of getAllDefinitions()) {
    if (def.popular) push(def);
  }

  return picked;
}
