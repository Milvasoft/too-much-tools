import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "JSONPath Tester & Evaluator",
  metaDescription:
    "Run a JSONPath expression against a JSON document and see every matched value alongside its normalized path, computed live in your browser.",
  heading: "Query JSON documents with JSONPath expressions",
  intro:
    "This tool runs a JSONPath expression against a JSON document and shows every value it matches, plus the normalized path each match came from. It's for working out the right query before you bake it into code, whether you're extracting fields from an API response or writing a filter expression. Matching uses jsonpath-plus, so filter expressions and wildcards are supported, and evaluation happens locally as you type.",
  steps: [
    "Paste a JSON document into the left panel, or load the example data.",
    "Type a JSONPath expression such as $.store.book[*].author into the query field.",
    "Read the matched values on the right and the match count above the field.",
    "Check the Paths panel below for the normalized location of each match.",
  ],
  notes: [
    "The query field uses jsonpath-plus syntax, a superset of the original JSONPath, so filter expressions like ?(@.price<10) and recursive descent like $..author work alongside plain dot and bracket paths. The Paths panel shows each match's location as a JSON Pointer-style path rather than the query syntax you typed.",
  ],
  faq: [
    {
      question: "What JSONPath syntax does this tool support?",
      answer:
        "It uses the jsonpath-plus library, which extends the original JSONPath with filter expressions such as ?(@.price<10), script expressions, and recursive descent with $.., beyond basic dot and bracket notation.",
    },
    {
      question: "Why does the Paths panel look different from my query?",
      answer:
        "The Paths panel shows each match's normalized location, similar to a JSON Pointer, rather than echoing the JSONPath expression you typed; it's meant to show you exactly where in the document each value lives.",
    },
    {
      question: "What happens if my JSONPath expression matches nothing?",
      answer:
        "The matches panel shows an empty array and the match count reads zero; an empty result usually means the path segment names or filter condition don't line up with the document's actual shape.",
    },
    {
      question: "Is the JSON document I'm querying sent to a server?",
      answer:
        "No. The query is evaluated in your browser as you type; the document you're inspecting, even if it's a real API response with account data, never leaves your machine.",
    },
  ],
  related: ["json-viewer", "json-schema", "regex-tester", "json-diff"],
});
