import { handleWorkerMessages } from "@/lib/worker/workerClient";
import type { BiConverterRequest } from "@/components/tool/BiConverter";
import { jsonToXml, xmlToJson } from "./logic";

handleWorkerMessages<BiConverterRequest, string>((r) =>
  !r.input.trim() ? "" : r.dir === "forward" ? jsonToXml(r.input) : xmlToJson(r.input),
);
