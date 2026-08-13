"use client";

import { useEffect, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { SplitGrid } from "@/components/tool/SplitGrid";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { useWorkerTransform } from "@/lib/worker/useWorkerTransform";
import { formatSql, SQL_DIALECTS, type SqlDialect, type SqlFormatOptions } from "./logic";

const EXAMPLE =
  "select u.id, u.name, count(o.id) as orders from users u left join orders o on o.user_id=u.id where u.active=1 group by u.id, u.name having count(o.id)>0 order by orders desc;";

export default function SqlFormatterTool({ initialInput }: ToolComponentProps) {
  const [input, setInput] = useState(initialInput ?? EXAMPLE);
  const [dialect, setDialect] = useState<SqlDialect>("sql");
  const [keywordCase, setKeywordCase] = useState<"upper" | "lower" | "preserve">(
    "upper",
  );
  const definition = getDefinition("sql-formatter")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const { result, error } = useWorkerTransform<
    { sql: string; options: SqlFormatOptions },
    string
  >({
    createWorker: () => new Worker(new URL("./worker.ts", import.meta.url)),
    buildRequest: () => ({ sql: input, options: { dialect, keywordCase, tabWidth: 2 } }),
    compute: (r) => (r.sql.trim() ? formatSql(r.sql, r.options) : ""),
    size: input.length,
    deps: [input, dialect, keywordCase],
    threshold: 20_000,
  });
  const output = result ?? "";

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
          Dialect
          <select
            value={dialect}
            onChange={(e) => setDialect(e.target.value as SqlDialect)}
            className="h-8 rounded-md border border-border bg-surface px-2 text-sm outline-none"
          >
            {SQL_DIALECTS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
          Keywords
          <select
            value={keywordCase}
            onChange={(e) =>
              setKeywordCase(e.target.value as "upper" | "lower" | "preserve")
            }
            className="h-8 rounded-md border border-border bg-surface px-2 text-sm outline-none"
          >
            <option value="upper">UPPERCASE</option>
            <option value="lower">lowercase</option>
            <option value="preserve">Preserve</option>
          </select>
        </label>
      </div>

      <SplitGrid leftLabel="SQL" rightLabel="Formatted">
        <ToolEditor
          label="SQL"
          value={input}
          onChange={setInput}
          language="sql"
          lineNumbers
          minRows={18}
          placeholder="Paste SQL…"
          footer={error ? <span className="text-danger">{error}</span> : undefined}
          actions={
            <>
              <Button size="sm" variant="ghost" onClick={() => setInput(EXAMPLE)}>
                Example
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setInput("")}>
                Clear
              </Button>
            </>
          }
        />
        <ToolEditor
          label="Formatted"
          value={error ? "" : output}
          readOnly
          language="sql"
          lineNumbers
          minRows={18}
          actions={
            <>
              <CopyButton size="sm" variant="ghost" value={output} />
              <SendToMenu source={definition} value={output} />
            </>
          }
        />
      </SplitGrid>
    </div>
  );
}
