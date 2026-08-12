import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "git-memo",
  name: "Git Cheatsheet",
  description:
    "A searchable memo of the git commands you keep forgetting, locally.",
  category: "devutils",
  keywords: [
    "git",
    "cheatsheet",
    "memo",
    "commands",
    "reference",
    "rebase",
    "stash",
    "reset",
  ],
  tags: ["reference"],
  execution: "local",
});
