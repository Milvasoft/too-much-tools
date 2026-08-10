import { handleWorkerMessages } from "@/lib/worker/workerClient";
import { diffText, type DiffRequest, type DiffResult } from "./logic";

// Runs the (potentially expensive) diff off the main thread for large inputs.
handleWorkerMessages<DiffRequest, DiffResult>((req) =>
  diffText(req.a, req.b, req.options),
);
