"use client";

import { useEffect, useRef, useState } from "react";
import JsBarcode from "jsbarcode";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { Button } from "@/components/ui/Button";
import { downloadBlob } from "@/lib/image/imageUtils";

const FORMATS = [
  "CODE128",
  "CODE39",
  "EAN13",
  "EAN8",
  "UPC",
  "ITF14",
  "MSI",
  "codabar",
];

export default function BarcodeGeneratorTool({ initialInput }: ToolComponentProps) {
  const [value, setValue] = useState(initialInput ?? "TOOMUCH-123");
  const [format, setFormat] = useState("CODE128");
  const [displayValue, setDisplayValue] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (initialInput !== undefined) setValue(initialInput);
  }, [initialInput]);

  useEffect(() => {
    if (!svgRef.current) return;
    if (!value) {
      setError("Enter a value.");
      return;
    }
    try {
      JsBarcode(svgRef.current, value, {
        format,
        displayValue,
        width: 2,
        height: 100,
        margin: 10,
        background: "#ffffff",
        lineColor: "#000000",
      });
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : `"${value}" is not valid for ${format}.`);
    }
  }, [value, format, displayValue]);

  const downloadSvg = () => {
    if (!svgRef.current || error) return;
    const svg = new XMLSerializer().serializeToString(svgRef.current);
    downloadBlob(new Blob([svg], { type: "image/svg+xml" }), "barcode.svg");
  };

  const downloadPng = () => {
    if (error) return;
    try {
      const canvas = document.createElement("canvas");
      JsBarcode(canvas, value, { format, displayValue, width: 2, height: 100, margin: 10 });
      canvas.toBlob((blob) => blob && downloadBlob(blob, "barcode.png"));
    } catch {
      /* handled by the live error above */
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-3">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Value to encode…"
          aria-label="Barcode value"
          className="h-10 rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground outline-none focus:border-accent"
        />
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
            Format
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="h-8 rounded-md border border-border bg-surface px-2 text-sm outline-none"
            >
              {FORMATS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
            <input
              type="checkbox"
              checked={displayValue}
              onChange={(e) => setDisplayValue(e.target.checked)}
            />
            Show text
          </label>
        </div>
        <p className="text-[11px] text-foreground-subtle">
          Tip: EAN-13 needs 12–13 digits, UPC needs 11–12, EAN-8 needs 7–8. CODE128
          accepts any text.
        </p>
      </div>

      <div className="flex flex-col items-center gap-3 self-start rounded-lg border border-border bg-surface p-4">
        <div className="flex min-h-[120px] w-full items-center justify-center overflow-auto rounded bg-white p-2">
          <svg ref={svgRef} />
        </div>
        {error && <p className="text-sm text-danger">{error}</p>}
        <div className="flex gap-2">
          <Button size="sm" variant="secondary" onClick={downloadPng} disabled={!!error}>
            PNG
          </Button>
          <Button size="sm" variant="secondary" onClick={downloadSvg} disabled={!!error}>
            SVG
          </Button>
        </div>
      </div>
    </div>
  );
}
