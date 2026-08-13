import { defineContent } from "@/lib/tool-sdk";

export default defineContent({
  title: "HTTP Status Codes & MIME Type Lookup",
  metaDescription:
    "Search HTTP status codes with their meaning, or look up MIME types by file extension, from a built-in reference list held entirely in the browser.",
  heading: "Two searchable reference lists: HTTP codes and MIME types",
  intro:
    "This tool bundles a list of common HTTP status codes, from 100 Continue through 5xx server errors, and a list of file extensions mapped to MIME types, and lets you search either one instantly. Reach for it when you need to remember what 409 or 422 actually means mid-debugging, or what Content-Type header to send for a .woff2 file. Both lists are static reference data shipped with the page and searched locally, so there's no lookup request to wait on.",
  steps: [
    "Switch between the HTTP Status and MIME Types tabs.",
    "Type a code, status word, extension or MIME type into the search box.",
    "Read the matching rows, each with its short description.",
    "Hover a row and use the copy button to grab that code or MIME type.",
  ],
  notes: [
    "The HTTP list covers the codes developers hit most often day to day, not the entire IANA registry; it groups them by class (1xx through 5xx) and includes a one-line description for each.",
    "The MIME list maps roughly forty common file extensions, covering text, application, image, audio, video and font types, to their standard media type strings for use in Content-Type headers or file uploads.",
  ],
  faq: [
    {
      question: "Does this cover every HTTP status code that exists?",
      answer:
        "No, it lists the codes developers run into regularly, roughly two dozen across the 1xx to 5xx classes, each with a short description, rather than the full IANA HTTP status code registry.",
    },
    {
      question: "How do I find the MIME type for a file extension?",
      answer:
        "Switch to the MIME Types tab and type the extension, with or without the leading dot, into the search box; matching extensions and their media type strings appear immediately.",
    },
    {
      question: "Does searching send anything over the network?",
      answer:
        "No, both the status code list and the MIME type list are bundled with the page and filtered in your browser as you type, so there's no lookup request or server involved.",
    },
    {
      question: "What does a specific status code like 429 actually mean?",
      answer:
        'Search for 429 in the HTTP Status tab to see it\'s "Too Many Requests" under the 4xx Client Error class, meaning the client hit a rate limit and should back off before retrying.',
    },
  ],
  related: ["user-agent-parser", "url-parser", "json-viewer", "basic-auth-generator"],
});
