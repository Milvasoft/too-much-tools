import { XMLBuilder, XMLParser } from "fast-xml-parser";

// preserveOrder keeps element order & mixed content, so reformatting is lossless.
const PARSE_OPTS = {
  ignoreAttributes: false,
  preserveOrder: true,
  parseTagValue: false,
  trimValues: true,
} as const;

function parse(xml: string) {
  const parser = new XMLParser(PARSE_OPTS);
  const tree = parser.parse(xml);
  if (!Array.isArray(tree) || tree.length === 0) {
    throw new Error("No XML elements found.");
  }
  return tree;
}

export function formatXml(xml: string, indentBy = "  "): string {
  const tree = parse(xml);
  const builder = new XMLBuilder({
    ...PARSE_OPTS,
    format: true,
    indentBy,
    suppressEmptyNode: true,
  });
  return builder.build(tree).replace(/\n\s*\n/g, "\n").trimEnd();
}

export function minifyXml(xml: string): string {
  const tree = parse(xml);
  const builder = new XMLBuilder({ ...PARSE_OPTS, format: false });
  return builder.build(tree).replace(/>\s+</g, "><").trim();
}
