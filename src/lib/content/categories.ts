import type { ToolCategoryId } from "@/lib/tool-sdk";

/**
 * Written copy for the category landing pages (`/tools/category/<id>`).
 *
 * Server-only, like the per-tool content: the category *names* live in
 * `@/lib/tool-sdk/categories` because the sidebar and command palette need
 * them on the client, but this prose is only ever rendered on the server.
 */
export interface CategoryContent {
  /** `<title>` without the site name. */
  title: string;
  /** `<meta name="description">`, 140-160 characters. */
  metaDescription: string;
  /** H1 for the category page. */
  heading: string;
  /** Two paragraphs of intro copy. */
  intro: string[];
}

export const CATEGORY_CONTENT: Record<ToolCategoryId, CategoryContent> = {
  json: {
    title: "JSON Tools, Format, Convert and Validate",
    metaDescription:
      "Format, minify, diff, query and convert JSON in your browser. JSON to YAML, XML, CSV and back, plus JSONPath and JSON Schema. Nothing is uploaded.",
    heading: "JSON tools that keep your payloads on your machine",
    intro: [
      "JSON is where most debugging starts: a response body that will not parse, two payloads that should be identical, a schema you need to hand to a colleague. These tools cover that loop end to end, from beautifying a minified blob to generating a JSON Schema and validating against it.",
      "Every one of them runs as plain client-side JavaScript. That matters more for JSON than for almost anything else, because the JSON you paste into a formatter is usually a real API response with real customer data in it.",
    ],
  },
  dotnet: {
    title: ".NET & C# Developer Tools",
    metaDescription:
      "C# to JSON, C# to TypeScript, appsettings.json to environment variables, connection string parsing and string escaping. Local, browser-only .NET utilities.",
    heading: ".NET tools for the parts the IDE does not cover",
    intro: [
      "Visual Studio handles most of a .NET day. It does not turn appsettings.json into the double-underscore environment variables Docker and Kubernetes want, or hand you a TypeScript interface for a C# DTO, or explain what is inside a connection string. That is what this category is for.",
      "Connection strings and appsettings files contain credentials, which is exactly why these conversions happen in your browser rather than on someone else's server.",
    ],
  },
  encoding: {
    title: "Encoding Tools, Base64, URL and Binary",
    metaDescription:
      "Encode and decode Base64 (including URL-safe), percent-encoded URLs and binary text in your browser. UTF-8 aware, nothing leaves your device.",
    heading: "Encoding and decoding, without the round trip to a server",
    intro: [
      "Encoding bugs are rarely conceptual, they are mechanical: a URL-safe Base64 string pasted into a standard decoder, a UTF-8 sequence mangled into mojibake, a percent-encoded parameter that was encoded twice. These tools show you the bytes at each step.",
      "They are also UTF-8 aware, which the average one-line `atob()` demo is not.",
    ],
  },
  security: {
    title: "Security Tools, JWT, Hashes, Keys and OTP",
    metaDescription:
      "Decode JWTs, hash with SHA and HMAC, generate passwords, RSA keys, UUIDs, TOTP codes and bcrypt hashes, entirely in your browser. Secrets stay local.",
    heading: "Security tools where pasting into a website is the risk",
    intro: [
      "This is the category where online tools are genuinely dangerous. A JWT from your staging environment is a working credential. A production connection string, an API secret, a password you are testing, a TOTP seed: pasting any of them into a server-side tool means handing a stranger something that still works.",
      "Everything here uses the browser's own Web Crypto API and never opens a network connection with your input. You can verify that: open DevTools, switch to the Network tab, and use the tool.",
    ],
  },
  text: {
    title: "Text Tools, Compare, Convert and Transform",
    metaDescription:
      "Diff two blocks of text, convert case, sort and dedupe lists, render Markdown, count characters and turn HTML into Markdown. All local, all instant.",
    heading: "Text utilities for the small jobs that break your flow",
    intro: [
      "Renaming forty database columns to camelCase, deduplicating a list of email addresses, checking whether two config blocks really differ, counting characters against a field limit. None of these deserve a script, and all of them are tedious by hand.",
      "Everything runs as you type, with no upload step and no result page.",
    ],
  },
  devutils: {
    title: "Developer Utilities, Regex and Cron",
    metaDescription:
      "Test regular expressions, read cron expressions in plain English, calculate chmod bits, convert number bases and data sizes. Browser-only developer tools.",
    heading: "The everyday utilities, in one place",
    intro: [
      "The grab-bag: a regex tester with live match groups, a cron expression explained in English with its next run times, chmod bits you can toggle, base and unit conversions, an ASCII table you do not have to search for.",
      "These are the tools you open ten times a day and close again in twenty seconds, so they load fast and work offline once the page has been visited.",
    ],
  },
  sql: {
    title: "SQL Tools, Formatter and Converters",
    metaDescription:
      "Format and beautify SQL for Postgres, MySQL and T-SQL, turn INSERT statements into JSON, and parameterize inline literals. Queries never leave your browser.",
    heading: "SQL formatting and conversion, locally",
    intro: [
      "A query pasted from a log file is one long line with no capitalisation. A query pasted from an ORM has literals inlined where parameters belong. These tools fix both, plus turn a dump of INSERT statements into JSON rows you can use as test data.",
      "Queries frequently contain real values from real tables, which is a good reason to keep them on your own machine.",
    ],
  },
  datetime: {
    title: "Date & Time Tools, Timestamps and Cron",
    metaDescription:
      "Convert Unix timestamps to dates across time zones, explain cron expressions, and do date arithmetic including ISO weeks and leap years. All in-browser.",
    heading: "Timestamps, time zones and cron, without the guesswork",
    intro: [
      "Is that field seconds or milliseconds? What is 1735689600 in Istanbul? Does `0 0 * * 1` fire on Sunday or Monday? Date and time questions are quick to ask and easy to get wrong, particularly across time zones and daylight saving boundaries.",
      "These tools answer them with your browser's own time zone database, so the local time they show is the local time you actually have.",
    ],
  },
  data: {
    title: "Data Tools, CSV, XML, YAML, TOML and Excel",
    metaDescription:
      "View CSV as a sortable table, format XML and YAML, convert JSON to Excel, generate fake test data, validate IBANs and parse phone numbers. Browser-only.",
    heading: "Data formats, converted and inspected in the browser",
    intro: [
      "Structured data arrives in whatever format the last system used: a CSV export, an XML SOAP response, a YAML manifest, an .xlsx someone attached to an email. This category reads all of them and converts between them.",
      "The spreadsheet and CSV tools are worth calling out. Those files usually hold personal data, and this is one of the few places you can open one without uploading it.",
    ],
  },
  images: {
    title: "Image Tools, Compress, QR Codes and Barcodes",
    metaDescription:
      "Compress and resize images, generate QR codes and barcodes, remove a solid background, and convert images to Base64 data URIs. Nothing is uploaded.",
    heading: "Image tools that never upload your image",
    intro: [
      "Compression, resizing, background removal, Base64 data URIs, QR codes and barcodes, all done with the browser's own canvas. The file you drop in is read from disk into memory and never sent anywhere.",
      "For photos and screenshots this is the whole point: an image compressor that uploads your screenshot to a server has seen your screenshot.",
    ],
  },
  network: {
    title: "Network Tools, Subnet and IP Calculators",
    metaDescription:
      "Calculate IPv4 subnets from CIDR, convert IP addresses between formats, expand ranges to CIDR blocks, generate ULA prefixes and look up MAC vendors. Local.",
    heading: "Subnets, addresses and MAC lookups",
    intro: [
      "Network maths is exact and unforgiving: one bit off in a netmask and the host range is wrong. These tools do the arithmetic for CIDR blocks, address formats, range-to-CIDR aggregation and IPv6 ULA prefixes, and show the binary so you can check the working.",
      "The MAC vendor lookup uses a bundled OUI list, so it works with no network connection at all.",
    ],
  },
  web: {
    title: "Web Developer Tools, URLs and Colors",
    metaDescription:
      "Parse and encode URLs, build query strings, convert colors, format code with Prettier, generate meta tags and inspect user agents. All client-side.",
    heading: "Front-end and web plumbing",
    intro: [
      "URLs, query strings, colors, meta tags, user agents, keycodes, HTTP status codes: the reference material and small conversions that front-end work is full of.",
      "The SafeLink decoder deserves a mention. It unwraps the Outlook redirect wrappers that hide where a link actually goes, which is useful when you are deciding whether an email is a phishing attempt.",
    ],
  },
};

export function getCategoryContent(id: ToolCategoryId): CategoryContent {
  return CATEGORY_CONTENT[id];
}
