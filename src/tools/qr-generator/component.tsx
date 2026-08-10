"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { Button } from "@/components/ui/Button";
import { downloadBlob } from "@/lib/image/imageUtils";

type Ecc = "L" | "M" | "Q" | "H";

export default function QrGeneratorTool({ initialInput }: ToolComponentProps) {
  const [text, setText] = useState(initialInput ?? "https://toomuch.tools");
  const [size, setSize] = useState(320);
  const [ecc, setEcc] = useState<Ecc>("M");
  const [margin, setMargin] = useState(2);
  const [dark, setDark] = useState("#000000");
  const [light, setLight] = useState("#ffffff");
  const [dataUrl, setDataUrl] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialInput !== undefined) setText(initialInput);
  }, [initialInput]);

  useEffect(() => {
    let cancelled = false;
    if (!text) {
      setDataUrl("");
      setError(null);
      return;
    }
    QRCode.toDataURL(text, {
      width: size,
      margin,
      errorCorrectionLevel: ecc,
      color: { dark, light },
    })
      .then((url) => {
        if (!cancelled) {
          setDataUrl(url);
          setError(null);
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setDataUrl("");
          setError(e instanceof Error ? e.message : "Could not generate QR code.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [text, size, ecc, margin, dark, light]);

  const downloadPng = () => {
    if (!dataUrl) return;
    fetch(dataUrl)
      .then((r) => r.blob())
      .then((blob) => downloadBlob(blob, "qr-code.png"));
  };

  const downloadSvg = async () => {
    const svg = await QRCode.toString(text, {
      type: "svg",
      margin,
      errorCorrectionLevel: ecc,
      color: { dark, light },
    });
    downloadBlob(new Blob([svg], { type: "image/svg+xml" }), "qr-code.svg");
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
      <div className="flex flex-col gap-3">
        <ToolEditor
          label="Text or URL"
          value={text}
          onChange={setText}
          minRows={6}
          placeholder="Enter text or a URL to encode…"
          footer={error ? <span className="text-danger">{error}</span> : undefined}
        />
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
            Size
            <select
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="h-8 rounded-md border border-border bg-surface px-2 text-sm outline-none"
            >
              {[160, 240, 320, 512, 800].map((s) => (
                <option key={s} value={s}>
                  {s}px
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
            Error correction
            <select
              value={ecc}
              onChange={(e) => setEcc(e.target.value as Ecc)}
              className="h-8 rounded-md border border-border bg-surface px-2 text-sm outline-none"
            >
              <option value="L">L (7%)</option>
              <option value="M">M (15%)</option>
              <option value="Q">Q (25%)</option>
              <option value="H">H (30%)</option>
            </select>
          </label>
          <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
            Margin
            <input
              type="number"
              min={0}
              max={10}
              value={margin}
              onChange={(e) => setMargin(Number(e.target.value) || 0)}
              className="h-8 w-16 rounded-md border border-border bg-surface px-2 text-right text-sm outline-none"
            />
          </label>
          <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
            Dark
            <input type="color" value={dark} onChange={(e) => setDark(e.target.value)} />
          </label>
          <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
            Light
            <input type="color" value={light} onChange={(e) => setLight(e.target.value)} />
          </label>
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 self-start rounded-lg border border-border bg-surface p-4">
        {dataUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={dataUrl} alt="QR code" className="max-w-full" width={size} height={size} />
        ) : (
          <div className="flex h-40 w-40 items-center justify-center text-sm text-foreground-subtle">
            No QR yet
          </div>
        )}
        <div className="flex gap-2">
          <Button size="sm" variant="secondary" onClick={downloadPng} disabled={!dataUrl}>
            PNG
          </Button>
          <Button size="sm" variant="secondary" onClick={downloadSvg} disabled={!text}>
            SVG
          </Button>
        </div>
      </div>
    </div>
  );
}
