import { handleWorkerMessages } from "@/lib/worker/workerClient";
import type { BiConverterRequest } from "@/components/tool/BiConverter";
import { csvToJson, jsonToCsv } from "./logic";

handleWorkerMessages<BiConverterRequest, string>((r) =>
  !r.input.trim() ? "" : r.dir === "forward" ? jsonToCsv(r.input) : csvToJson(r.input),
);
