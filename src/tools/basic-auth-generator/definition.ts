import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "basic-auth-generator",
  name: "Basic Auth Generator",
  description:
    "Turn a username and password into an HTTP Basic Authorization header, locally.",
  category: "security",
  keywords: [
    "basic",
    "auth",
    "authorization",
    "header",
    "http",
    "base64",
    "credentials",
    "curl",
    "rfc7617",
  ],
  tags: ["security", "web"],
  execution: "local",
});
