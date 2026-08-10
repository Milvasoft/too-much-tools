import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "data-size",
  name: "Data Size Converter",
  description:
    "Convert between bytes, KB/MB/GB/TB, binary KiB/MiB/GiB and bits — locally.",
  category: "devutils",
  keywords: [
    "data",
    "size",
    "byte",
    "bytes",
    "kb",
    "mb",
    "gb",
    "tb",
    "kib",
    "mib",
    "gib",
    "bit",
    "bits",
    "storage",
    "memory",
    "unit",
    "convert",
    "converter",
  ],
  tags: ["converter"],
  execution: "local",
  inputType: "text",
  outputType: "text",
});
