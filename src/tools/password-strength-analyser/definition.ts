import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "password-strength-analyser",
  name: "Password Strength Analyser",
  description:
    "Estimate a password's entropy and crack time from its character sets, locally.",
  category: "security",
  keywords: [
    "password",
    "strength",
    "entropy",
    "crack",
    "time",
    "analyze",
    "analyser",
    "secure",
    "bits",
  ],
  tags: ["security"],
  execution: "local",
});
