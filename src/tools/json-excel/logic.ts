/**
 * Pure helpers for the JSON ↔ Excel tool. The actual .xlsx read/write (SheetJS)
 * happens in the component because it deals with Blobs/files; this module keeps
 * the JSON-shape validation testable.
 */

export function normalizeRows(jsonText: string): Record<string, unknown>[] {
  const parsed = JSON.parse(jsonText) as unknown;
  const rows = Array.isArray(parsed) ? parsed : [parsed];
  const ok = rows.every(
    (r) => r !== null && typeof r === "object" && !Array.isArray(r),
  );
  if (!ok) {
    throw new Error("Expected a JSON object or an array of objects.");
  }
  return rows as Record<string, unknown>[];
}

/** Ordered union of keys across all rows — the spreadsheet's columns. */
export function columnsOf(rows: Record<string, unknown>[]): string[] {
  const cols: string[] = [];
  for (const row of rows) {
    for (const key of Object.keys(row)) {
      if (!cols.includes(key)) cols.push(key);
    }
  }
  return cols;
}
