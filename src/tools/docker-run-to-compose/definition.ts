import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "docker-run-to-compose",
  name: "Docker Run to Compose",
  description:
    "Convert a `docker run` command into a docker-compose service definition, locally.",
  category: "devutils",
  keywords: [
    "docker",
    "run",
    "compose",
    "docker-compose",
    "convert",
    "converter",
    "yaml",
    "container",
    "devops",
  ],
  tags: ["converter", "devops"],
  execution: "local",
  outputType: "yaml",
});
