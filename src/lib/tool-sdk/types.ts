import type { ComponentType } from "react";

/**
 * Data types that flow in and out of tools. Declaring these lets the registry
 * compute valid "Send To" destinations without any tool knowing about another.
 * Keep this list intentionally small; add types only when a real tool needs one.
 */
export type ToolDataType =
  | "text"
  | "json"
  | "xml"
  | "yaml"
  | "toml"
  | "sql"
  | "markdown"
  | "html"
  | "csv"
  | "base64"
  | "jwt"
  | "url"
  | "image"
  | "binary";

/**
 * Where a tool actually executes.
 * - local:  runs entirely in the browser; input never leaves the device.
 * - server: requires server processing.
 * - hybrid: primarily local, but may optionally use the server.
 *
 * `local` is the default and strongly preferred for privacy.
 */
export type ToolExecution = "local" | "server" | "hybrid";

export type ToolCategoryId =
  | "json"
  | "dotnet"
  | "encoding"
  | "security"
  | "text"
  | "devutils"
  | "sql"
  | "datetime"
  | "data"
  | "images"
  | "network"
  | "web";

export interface ToolCategory {
  id: ToolCategoryId;
  name: string;
  /** Short blurb used on the homepage / category pages. */
  description: string;
}

/**
 * The metadata contract every tool must satisfy. This object is intentionally
 * lightweight, it must NOT import heavy libraries or the tool's React
 * component, so the registry can load every definition eagerly for search,
 * categories and the command palette without shipping tool code.
 */
export interface ToolDefinition {
  /** URL-safe, stable identifier. Also the route: /tools/<id>. */
  id: string;
  name: string;
  /** One sentence, no marketing. Drives SEO description + tool header. */
  description: string;

  category: ToolCategoryId;

  /** Extra search terms / aliases so "token" finds the JWT decoder, etc. */
  keywords: string[];

  /**
   * Optional cross-cutting tags for finer categorization than the single
   * `category`. Unlike `category` (one primary bucket), a tool can carry many
   * tags (e.g. "converter", "generator", "dotnet", "clipboard"). Surfaced in
   * search today; can drive tag-based browsing/filtering later.
   */
  tags?: string[];

  execution: ToolExecution;

  /** What the tool can receive from a "Send To" and what it emits. */
  inputType?: ToolDataType;
  outputType?: ToolDataType;

  /** Optional short label used in dense lists; falls back to `name`. */
  shortName?: string;

  /** Marks tools surfaced in the "Popular" section of the homepage. */
  popular?: boolean;
}

/**
 * A tool's React component receives an optional initial input, which is how a
 * "Send To" hands data to the destination tool. Components must treat this as
 * ephemeral seed state, never persist it.
 */
export interface ToolComponentProps {
  initialInput?: string;
}

export type ToolComponent = ComponentType<ToolComponentProps>;

/**
 * A registry entry pairs light metadata with a lazy loader for the (heavy)
 * component. The loader enables per-tool code splitting: opening one tool does
 * not download every other tool's JavaScript.
 */
export interface ToolEntry {
  definition: ToolDefinition;
  load: () => Promise<{ default: ToolComponent }>;
}
