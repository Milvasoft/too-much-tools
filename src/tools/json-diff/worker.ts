import { handleWorkerMessages } from "@/lib/worker/workerClient";
import { diffJson, type JsonDiffResult } from "./logic";

handleWorkerMessages<{ a: string; b: string }, JsonDiffResult>((req) =>
  diffJson(req.a, req.b),
);
