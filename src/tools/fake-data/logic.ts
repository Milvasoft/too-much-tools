/** Small, dependency-free fake-data generator. All values are random & local. */

export type FakeType =
  | "firstName"
  | "lastName"
  | "fullName"
  | "email"
  | "username"
  | "phone"
  | "uuid"
  | "int"
  | "decimal"
  | "boolean"
  | "date"
  | "datetime"
  | "company"
  | "city"
  | "country"
  | "street"
  | "url"
  | "ipv4"
  | "word"
  | "sentence"
  | "color";

export const FAKE_TYPES: FakeType[] = [
  "firstName", "lastName", "fullName", "email", "username", "phone", "uuid",
  "int", "decimal", "boolean", "date", "datetime", "company", "city", "country",
  "street", "url", "ipv4", "word", "sentence", "color",
];

export interface FakeField {
  name: string;
  type: FakeType;
}

export type OutputFormat = "json" | "csv" | "sql";

const FIRST = "James Mary John Patricia Robert Jennifer Ada Grace Linus Alan Katherine Margaret Omar Yuki Sofia Chen Priya Diego Fatima Noah".split(" ");
const LAST = "Smith Johnson Williams Brown Jones Lovelace Hopper Turing Torvalds Curie Hamilton Khan Tanaka Garcia Nakamura Patel Rossi Haddad Kim Silva".split(" ");
const COMPANY = "Acme Globex Initech Umbrella Soylent Hooli Stark Wayne Wonka Cyberdyne Massive Vandelay".split(" ");
const CITY = "London Berlin Tokyo Paris Madrid Istanbul Toronto Austin Oslo Lisbon Seoul Cairo".split(" ");
const COUNTRY = "USA UK Germany Japan France Spain Turkey Canada Norway Portugal Brazil India".split(" ");
const STREETS = "Main Oak Pine Maple Cedar Elm Washington Park Lake Hill".split(" ");
const WORDS = "system data cloud vector matrix kernel buffer socket thread cache token schema".split(" ");
const DOMAINS = "example.com test.dev mail.io acme.co".split(" ");

const r = (n: number) => Math.floor(Math.random() * n);
const pick = <T>(a: T[]): T => a[r(a.length)];

function slug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

export function generateValue(type: FakeType): string | number | boolean {
  switch (type) {
    case "firstName":
      return pick(FIRST);
    case "lastName":
      return pick(LAST);
    case "fullName":
      return `${pick(FIRST)} ${pick(LAST)}`;
    case "username":
      return `${slug(pick(FIRST))}${r(1000)}`;
    case "email":
      return `${slug(pick(FIRST))}.${slug(pick(LAST))}@${pick(DOMAINS)}`;
    case "phone":
      return `+1-${200 + r(800)}-${100 + r(900)}-${1000 + r(9000)}`;
    case "uuid":
      return crypto.randomUUID();
    case "int":
      return r(10000);
    case "decimal":
      return Math.round(r(100000)) / 100;
    case "boolean":
      return Math.random() < 0.5;
    case "date":
      return new Date(Date.now() - r(1e10)).toISOString().slice(0, 10);
    case "datetime":
      return new Date(Date.now() - r(1e10)).toISOString();
    case "company":
      return `${pick(COMPANY)} ${pick(["Inc", "LLC", "Ltd", "Corp"])}`;
    case "city":
      return pick(CITY);
    case "country":
      return pick(COUNTRY);
    case "street":
      return `${1 + r(999)} ${pick(STREETS)} St`;
    case "url":
      return `https://${pick(DOMAINS)}/${slug(pick(WORDS))}`;
    case "ipv4":
      return `${r(256)}.${r(256)}.${r(256)}.${r(256)}`;
    case "word":
      return pick(WORDS);
    case "sentence":
      return Array.from({ length: 5 + r(6) }, () => pick(WORDS)).join(" ");
    case "color":
      return "#" + r(0x1000000).toString(16).padStart(6, "0");
  }
}

export function generateRows(
  fields: FakeField[],
  count: number,
): Record<string, string | number | boolean>[] {
  const n = Math.max(1, Math.min(count, 5000));
  return Array.from({ length: n }, () => {
    const row: Record<string, string | number | boolean> = {};
    for (const f of fields) row[f.name] = generateValue(f.type);
    return row;
  });
}

function sqlValue(v: unknown): string {
  if (v === null || v === undefined) return "NULL";
  if (typeof v === "number") return String(v);
  if (typeof v === "boolean") return v ? "1" : "0";
  return `'${String(v).replace(/'/g, "''")}'`;
}

function csvValue(v: unknown): string {
  const s = v === null || v === undefined ? "" : String(v);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function formatOutput(
  rows: Record<string, string | number | boolean>[],
  format: OutputFormat,
  tableName = "data",
): string {
  if (rows.length === 0) return "";
  const cols = Object.keys(rows[0]);
  if (format === "json") return JSON.stringify(rows, null, 2);
  if (format === "csv") {
    return [
      cols.map(csvValue).join(","),
      ...rows.map((row) => cols.map((c) => csvValue(row[c])).join(",")),
    ].join("\n");
  }
  // SQL
  const colList = cols.map((c) => `"${c}"`).join(", ");
  return rows
    .map(
      (row) =>
        `INSERT INTO ${tableName} (${colList}) VALUES (${cols
          .map((c) => sqlValue(row[c]))
          .join(", ")});`,
    )
    .join("\n");
}
