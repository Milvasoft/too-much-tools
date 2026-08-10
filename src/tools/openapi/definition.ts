import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "openapi",
  name: "OpenAPI Viewer",
  description:
    "Explore an OpenAPI/Swagger spec (JSON or YAML) and generate C# models from its schemas — locally.",
  category: "web",
  keywords: [
    "openapi",
    "swagger",
    "api",
    "spec",
    "viewer",
    "csharp",
    "models",
    "schema",
    "rest",
  ],
  tags: ["viewer", "dotnet"],
  execution: "local",
  inputType: "json",
  outputType: "text",
});
