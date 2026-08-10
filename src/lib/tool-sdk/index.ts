export * from "./types";
export * from "./categories";

import type { ToolDefinition } from "./types";

/**
 * Helper for authoring a tool definition. Provides no runtime magic today, but
 * gives a single choke point for defaults/validation as the contract evolves,
 * and keeps `definition.ts` files terse and type-checked.
 */
export function defineTool(def: ToolDefinition): ToolDefinition {
  return def;
}
