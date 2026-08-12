import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "URL Parser (Protocol, Host, Query, Fragment)",
  metaDescription:
    "Paste a URL to break it into protocol, credentials, host, port, path, fragment and every query parameter as a table, using the browser's own URL parser.",
  heading: "Break a URL down into its component parts",
  intro:
    "Paste a URL and this tool runs it through the platform's built-in URL parser to split it into protocol, username, password, hostname, port, origin, path, hash and a full list of query parameters, duplicates preserved in order. It's useful when you're debugging a redirect chain, checking what a third-party link actually points at, or verifying that a query string was built correctly. Because parsing happens with the browser's own URL API, nothing about the link is requested or sent anywhere.",
  steps: [
    "Paste a full URL into the input field, including its scheme, such as https://.",
    "Read the Components panel for protocol, hostname, port, path, credentials and fragment.",
    "Check the Query parameters panel for every key/value pair, in the order they appear in the URL.",
    "Copy the JSON representation, or use Send To to pass it into another tool.",
  ],
  notes: [
    "Query parameters are also offered as a JSON object, where a key that repeats in the URL (like tag=a&tag=b) becomes a JSON array of values rather than overwriting the earlier one, matching how the query string tool treats duplicates.",
    "Parsing requires an absolute URL, since it's built on the WHATWG URL constructor; a bare path or hostname without a scheme will fail to parse rather than being guessed at.",
  ],
  faq: [
    {
      question: "Why does parsing fail on a URL without https:// in front?",
      answer:
        "The tool uses the browser's URL constructor, which requires an absolute URL with a scheme; paste the full address including http:// or https:// rather than just a bare domain or path.",
    },
    {
      question: "How are repeated query parameters like page=1&page=2 shown?",
      answer:
        "The parameter list panel shows each occurrence separately in order, and the JSON representation groups repeated keys into an array of values instead of keeping only the last one.",
    },
    {
      question: "Does parsing a URL here send it to a server first?",
      answer:
        "No, splitting the URL into its parts is done entirely with the browser's built-in URL API running on the page, so a link containing an auth token or session parameter is never transmitted anywhere to be parsed.",
    },
    {
      question: "Does this tool show me the username and password in a URL?",
      answer:
        "Yes, if the URL includes userinfo like https://user:pass@host, the username and password fields are extracted and shown separately in the components table alongside the rest of the parts.",
    },
  ],
  related: ["query-string", "url-encode", "safelink-decoder", "meta-tag-generator"],
});
