import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "config-validator",
  name: "Config Validator",
  description:
    "Validate YAML, Docker Compose and Kubernetes manifests for structure and common mistakes — locally.",
  category: "web",
  keywords: [
    "yaml",
    "validator",
    "docker",
    "docker compose",
    "kubernetes",
    "k8s",
    "manifest",
    "lint",
    "devops",
  ],
  tags: ["validator", "devops"],
  execution: "local",
  inputType: "yaml",
  outputType: "text",
});
