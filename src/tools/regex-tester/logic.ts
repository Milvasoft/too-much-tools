/**
 * Regex evaluation. This uses the JavaScript engine (RegExp) — semantics differ
 * from .NET/PCRE, so the UI must label the engine and never imply parity.
 */

export interface RegexMatch {
  index: number;
  match: string;
  groups: string[];
  namedGroups: Record<string, string>;
}

export interface RegexResult {
  matches: RegexMatch[];
  error: string | null;
  replacement?: string;
}

const MAX_MATCHES = 10000; // guardrail against runaway global matches

export type RegexEngine = "js" | "dotnet";

/**
 * Best-effort translation of a few .NET-only constructs to their JavaScript
 * equivalents. This does NOT make the JS engine behave like .NET — it only
 * lets common .NET patterns run. The UI clearly labels ".NET (approximated)".
 */
export function translateDotNet(pattern: string): string {
  return pattern
    .replace(/\(\?'([^']+)'/g, "(?<$1>") // (?'name'…) → (?<name>…)
    .replace(/\\A/g, "^") // start of string
    .replace(/\\[Zz]/g, "$"); // end of string
}

export function runRegex(
  pattern: string,
  flags: string,
  input: string,
  replacement?: string,
  engine: RegexEngine = "js",
): RegexResult {
  if (!pattern) return { matches: [], error: null };

  const effective = engine === "dotnet" ? translateDotNet(pattern) : pattern;

  let re: RegExp;
  try {
    re = new RegExp(effective, flags);
  } catch (e) {
    return { matches: [], error: e instanceof Error ? e.message : "Invalid regex" };
  }

  const matches: RegexMatch[] = [];
  const global = flags.includes("g");

  try {
    if (global) {
      let m: RegExpExecArray | null;
      let guard = 0;
      while ((m = re.exec(input)) !== null) {
        matches.push(toMatch(m));
        if (m.index === re.lastIndex) re.lastIndex++; // avoid zero-length loop
        if (++guard > MAX_MATCHES) break;
      }
    } else {
      const m = re.exec(input);
      if (m) matches.push(toMatch(m));
    }
  } catch (e) {
    return { matches, error: e instanceof Error ? e.message : "Match failed" };
  }

  const result: RegexResult = { matches, error: null };
  if (replacement !== undefined) {
    try {
      result.replacement = input.replace(re, replacement);
    } catch {
      // ignore replace-only errors; matches are still useful
    }
  }
  return result;
}

function toMatch(m: RegExpExecArray): RegexMatch {
  return {
    index: m.index,
    match: m[0],
    groups: m.slice(1).map((g) => g ?? ""),
    namedGroups: { ...(m.groups ?? {}) },
  };
}
