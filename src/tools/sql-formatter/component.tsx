"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { formatSql, SQL_DIALECTS, type SqlDialect } from "./logic";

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

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: null as string | null };
    try {
      return {
        output: formatSql(input, { dialect, keywordCase, tabWidth: 2 }),
        error: null,
      };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Failed." };
    }
  }, [input, dialect, keywordCase]);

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

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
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
      </div>
    </div>
  );
}
