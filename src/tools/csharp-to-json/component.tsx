"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { ConverterLayout } from "@/components/tool/ConverterLayout";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { csharpToJson, jsonToCsharp } from "./logic";

type Direction = "cs-to-json" | "json-to-cs";

const EXAMPLE_CS = `public class UserResponse
{
    public string Name { get; set; }
    public int Age { get; set; }
    public bool Active { get; set; }
    public AddressDto Address { get; set; }
    public List<string> Tags { get; set; }
}

public class AddressDto
{
    public string Street { get; set; }
    public string City { get; set; }
}`;

const EXAMPLE_JSON = JSON.stringify(
  { id: 1, name: "Ada", active: true, tags: ["a", "b"], address: { city: "X" } },
  null,
  2,
);

export default function CsharpJsonTool({ initialInput }: ToolComponentProps) {
  const [dir, setDir] = useState<Direction>("cs-to-json");
  const [input, setInput] = useState(initialInput ?? EXAMPLE_CS);
  const [camelCase, setCamelCase] = useState(true);
  const [sampleValues, setSampleValues] = useState(false);
  const [useRecords, setUseRecords] = useState(false);
  const definition = getDefinition("csharp-to-json")!;

  useEffect(() => {
    // A Send-To payload is JSON → switch to JSON→C# and seed it.
    if (initialInput !== undefined) {
      setInput(initialInput);
      setDir("json-to-cs");
    }
  }, [initialInput]);

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: null as string | null };
    try {
      return {
        output:
          dir === "cs-to-json"
            ? csharpToJson(input, { camelCase, sampleValues })
            : jsonToCsharp(input, { useRecords }),
        error: null,
      };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Failed." };
    }
  }, [input, dir, camelCase, sampleValues, useRecords]);

  const swap = () => {
    setDir((d) => (d === "cs-to-json" ? "json-to-cs" : "cs-to-json"));
    setInput(output || (dir === "cs-to-json" ? EXAMPLE_JSON : EXAMPLE_CS));
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <div className="inline-flex overflow-hidden rounded-md border border-border">
          <button
            onClick={() => setDir("cs-to-json")}
            className={`h-8 px-3 text-sm font-medium transition-colors ${
              dir === "cs-to-json"
                ? "bg-accent text-accent-foreground"
                : "bg-surface text-foreground-muted hover:bg-surface-secondary"
            }`}
          >
            C# → JSON
          </button>
          <button
            onClick={() => setDir("json-to-cs")}
            className={`h-8 px-3 text-sm font-medium transition-colors ${
              dir === "json-to-cs"
                ? "bg-accent text-accent-foreground"
                : "bg-surface text-foreground-muted hover:bg-surface-secondary"
            }`}
          >
            JSON → C#
          </button>
        </div>

        {dir === "cs-to-json" ? (
          <>
            <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
              <input type="checkbox" checked={camelCase} onChange={(e) => setCamelCase(e.target.checked)} />
              camelCase
            </label>
            <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
              <input type="checkbox" checked={sampleValues} onChange={(e) => setSampleValues(e.target.checked)} />
              Example values
            </label>
            <span className="rounded-full border border-border px-2 py-0.5 text-[11px] text-foreground-subtle">
              Loose mode
            </span>
          </>
        ) : (
          <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
            <input type="checkbox" checked={useRecords} onChange={(e) => setUseRecords(e.target.checked)} />
            Use records
          </label>
        )}
      </div>

      <ConverterLayout
        input={
          <ToolEditor
            label={dir === "cs-to-json" ? "C#" : "JSON"}
            value={input}
            onChange={setInput}
            language={dir === "cs-to-json" ? "text" : "json"}
            lineNumbers
            minRows={20}
            footer={error ? <span className="text-danger">{error}</span> : undefined}
            actions={
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setInput(dir === "cs-to-json" ? EXAMPLE_CS : EXAMPLE_JSON)}
              >
                Example
              </Button>
            }
          />
        }
        center={
          <button
            onClick={swap}
            className="my-2 flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-foreground-muted transition-colors hover:bg-surface-secondary"
            title="Swap direction"
            aria-label="Swap direction"
          >
            ⇄
          </button>
        }
        output={
          <ToolEditor
            label={dir === "cs-to-json" ? "JSON" : "C#"}
            value={error ? "" : output}
            readOnly
            language={dir === "cs-to-json" ? "json" : "text"}
            lineNumbers
            minRows={20}
            actions={
              <>
                <CopyButton size="sm" variant="ghost" value={output} />
                <SendToMenu source={definition} value={output} />
              </>
            }
          />
        }
      />
    </div>
  );
}
