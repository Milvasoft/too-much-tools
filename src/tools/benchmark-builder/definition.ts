import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "benchmark-builder",
  name: "Benchmark Builder",
  description:
    "Compare timing samples across suites by mean and variance, then export the results, locally.",
  category: "devutils",
  keywords: [
    "benchmark",
    "compare",
    "performance",
    "mean",
    "variance",
    "timing",
    "measure",
    "suite",
  ],
  tags: ["reference"],
  execution: "local",
});
