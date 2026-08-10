import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "http-mime",
  name: "HTTP Status & MIME Lookup",
  description:
    "Look up HTTP status codes and MIME types with quick search — all local reference.",
  category: "web",
  keywords: [
    "http",
    "status",
    "code",
    "mime",
    "content-type",
    "media type",
    "404",
    "500",
    "lookup",
    "reference",
  ],
  tags: ["reference"],
  execution: "local",
  outputType: "text",
});
