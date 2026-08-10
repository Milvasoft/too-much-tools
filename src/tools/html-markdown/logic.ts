import TurndownService from "turndown";

const service = new TurndownService({
  headingStyle: "atx",
  codeBlockStyle: "fenced",
  bulletListMarker: "-",
  emDelimiter: "*",
});

/** Convert HTML to Markdown. Pure and deterministic. */
export function htmlToMarkdown(html: string): string {
  return service.turndown(html).trim();
}
