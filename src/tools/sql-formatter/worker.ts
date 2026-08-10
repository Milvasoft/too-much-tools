import { handleWorkerMessages } from "@/lib/worker/workerClient";
import { formatSql, type SqlFormatOptions } from "./logic";

handleWorkerMessages<{ sql: string; options: SqlFormatOptions }, string>((req) =>
  req.sql.trim() ? formatSql(req.sql, req.options) : "",
);
