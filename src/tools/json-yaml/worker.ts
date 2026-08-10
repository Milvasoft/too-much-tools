import { handleWorkerMessages } from "@/lib/worker/workerClient";
import type { BiConverterRequest } from "@/components/tool/BiConverter";
import { jsonToYaml, yamlToJson } from "./logic";

handleWorkerMessages<BiConverterRequest, string>((r) =>
  !r.input.trim() ? "" : r.dir === "forward" ? jsonToYaml(r.input) : yamlToJson(r.input),
);
