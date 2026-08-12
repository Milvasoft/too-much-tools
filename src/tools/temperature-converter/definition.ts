import { defineTool } from "@/lib/tool-sdk";

export default defineTool({
  id: "temperature-converter",
  name: "Temperature Converter",
  description:
    "Convert temperatures between Celsius, Fahrenheit, Kelvin and Rankine, locally.",
  category: "devutils",
  keywords: [
    "temperature",
    "celsius",
    "fahrenheit",
    "kelvin",
    "rankine",
    "convert",
    "converter",
    "degrees",
  ],
  tags: ["converter"],
  execution: "local",
  inputType: "text",
  outputType: "text",
});
