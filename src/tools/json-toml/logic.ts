import { parse, stringify } from "smol-toml";

export function jsonToToml(jsonText: string): string {
  const value = JSON.parse(jsonText) as Record<string, unknown>;
  return stringify(value);
}

export function tomlToJson(tomlText: string, indent = 2): string {
  const value = parse(tomlText);
  return JSON.stringify(value, null, indent);
}
