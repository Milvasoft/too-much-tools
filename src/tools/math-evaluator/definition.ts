import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "math-evaluator",
  name: "Math Evaluator",
  description:
    "Evaluate math expressions with functions and constants, locally (no eval).",
  category: "devutils",
  keywords: [
    "math",
    "evaluate",
    "expression",
    "calculator",
    "compute",
    "arithmetic",
    "sqrt",
    "sin",
    "cos",
    "formula",
  ],
  tags: ["converter"],
  execution: "local",
  inputType: "text",
});
