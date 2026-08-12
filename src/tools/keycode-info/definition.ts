import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "keycode-info",
  name: "Keycode Info",
  description:
    "Press any key to see its JavaScript event.key, code, keyCode and modifiers, locally.",
  category: "web",
  keywords: [
    "keycode",
    "key",
    "code",
    "keyboard",
    "event",
    "javascript",
    "which",
    "keydown",
  ],
  tags: ["reference"],
  execution: "local",
});
