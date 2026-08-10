/**
 * URL percent-encoding. "component" escapes reserved characters (for a single
 * query value or path segment); "full" preserves URL structure (`:/?#` etc.).
 */
export type UrlEncodeScope = "component" | "full";

export function encodeUrl(input: string, scope: UrlEncodeScope): string {
  return scope === "component" ? encodeURIComponent(input) : encodeURI(input);
}

export function decodeUrl(input: string, scope: UrlEncodeScope): string {
  return scope === "component" ? decodeURIComponent(input) : decodeURI(input);
}
