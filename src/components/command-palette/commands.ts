import type { ToolDefinition } from "@/lib/tool-sdk";
import { preferences } from "@/lib/preferences/store";

/**
 * The palette is intentionally extensible beyond tools: an ActionCommand can do
 * anything (switch theme, toggle favorite…). Today tools dominate, but this
 * discriminated union lets actions live alongside them without a rewrite.
 */
export type Command =
  | { kind: "tool"; id: string; title: string; subtitle: string; keywords: string[] }
  | {
      kind: "action";
      id: string;
      title: string;
      subtitle: string;
      keywords: string[];
      run: () => void;
    }
  | {
      // "Smart paste": detected content routed to a tool, seeded with the value.
      kind: "smart";
      id: string;
      title: string;
      subtitle: string;
      keywords: string[];
      toolId: string;
      value: string;
    };

export function toolToCommand(def: ToolDefinition): Command {
  return {
    kind: "tool",
    id: def.id,
    title: def.name,
    subtitle: def.description,
    keywords: def.keywords,
  };
}

/** Non-tool commands available in the palette. */
export const ACTION_COMMANDS: Command[] = [
  {
    kind: "action",
    id: "theme-dark",
    title: "Switch to Dark Mode",
    subtitle: "Theme",
    keywords: ["theme", "dark", "night", "appearance"],
    run: () => preferences.set("theme", "dark"),
  },
  {
    kind: "action",
    id: "theme-light",
    title: "Switch to Light Mode",
    subtitle: "Theme",
    keywords: ["theme", "light", "day", "appearance"],
    run: () => preferences.set("theme", "light"),
  },
  {
    kind: "action",
    id: "theme-system",
    title: "Use System Theme",
    subtitle: "Theme",
    keywords: ["theme", "system", "auto", "appearance"],
    run: () => preferences.set("theme", "system"),
  },
];
