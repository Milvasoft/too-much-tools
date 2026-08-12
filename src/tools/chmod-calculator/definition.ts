import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "chmod-calculator",
  name: "Chmod Calculator",
  description:
    "Toggle Unix read/write/execute bits and get the octal and symbolic chmod, locally.",
  category: "devutils",
  keywords: [
    "chmod",
    "permissions",
    "unix",
    "linux",
    "octal",
    "symbolic",
    "rwx",
    "755",
    "file",
  ],
  tags: ["converter"],
  execution: "local",
});
