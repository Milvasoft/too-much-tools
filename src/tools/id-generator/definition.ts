import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "id-generator",
  name: "ID Generator",
  description:
    "Generate GUIDs, UUID v4, time-sortable UUID v7 and ULIDs locally, in bulk.",
  category: "security",
  keywords: [
    "guid",
    "uuid",
    "uuidv4",
    "uuidv7",
    "ulid",
    "id",
    "identifier",
    "random",
    "unique",
  ],
  tags: ["generator", "clipboard"],
  execution: "local",
  outputType: "text",
  popular: true,
});
