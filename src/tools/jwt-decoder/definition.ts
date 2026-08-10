import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "jwt-decoder",
  name: "JWT Decoder",
  description:
    "Decode a JSON Web Token's header and payload and inspect its claims — locally.",
  category: "security",
  keywords: ["jwt", "token", "json web token", "bearer", "auth", "claims", "decode"],
  tags: ["parser", "security"],
  execution: "local",
  inputType: "jwt",
  outputType: "json",
  popular: true,
});
