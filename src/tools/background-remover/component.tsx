"use client";

import { useEffect, useRef, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { ImagePicker } from "@/components/tool/ImagePicker";
import { Button } from "@/components/ui/Button";
import {
  canvasToBlob,
  downloadBlob,
  fileToDataUri,
  formatBytes,
  loadImage,
} from "@/lib/image/imageUtils";
import { autoDetectBackground, removeBackground, type RGB } from "./logic";

const CHECKER = {
  backgroundImage:
    "repeating-conic-gradient(rgba(128,128,128,.25) 0% 25%, transparent 0% 50%)",
  backgroundSize: "16px 16px",
} as const;

const toHex = (c: RGB) =>
  "#" + [c.r, c.g, c.b].map((v) => v.toString(16).padStart(2, "0")).join("");
const fromHex = (hex: string): RGB => ({
  r: parseInt(hex.slice(1, 3), 16),
  g: parseInt(hex.slice(3, 5), 16),
  b: parseInt(hex.slice(5, 7), 16),
});

export default function BackgroundRemoverTool(_props: ToolComponentProps) {
  const [original, setOriginal] = useState<{ dataUri: string; w: number; h: number } | null>(
    null,
  );
  const [target, setTarget] = useState<RGB>({ r: 255, g: 255, b: 255 });
  const [tolerance, setTolerance] = useState(40);
  const [feather, setFeather] = useState(15);
  const [result, setResult] = useState<{ url: string; blob: Blob; size: number } | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);

  const srcCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const origDataRef = useRef<Uint8ClampedArray | null>(null);

  const onFile = async (file: File) => {
    try {
      const dataUri = await fileToDataUri(file);
      const img = await loadImage(dataUri);
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("Canvas not available.");
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      srcCanvasRef.current = canvas;
      origDataRef.current = imageData.data;
      setOriginal({ dataUri, w: canvas.width, h: canvas.height });
      setTarget(autoDetectBackground(imageData.data, canvas.width, canvas.height));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load image.");
    }
  };

  // Reprocess whenever the key color or thresholds change.
  useEffect(() => {
    const orig = origDataRef.current;
    if (!original || !orig) return;
    let revoked: string | null = null;

    const data = new Uint8ClampedArray(orig); // clone
    removeBackground(data, target, tolerance, feather);
    const out = document.createElement("canvas");
    out.width = original.w;
    out.height = original.h;
    const ctx = out.getContext("2d");
    if (!ctx) return;
    ctx.putImageData(new ImageData(data, original.w, original.h), 0, 0);
    canvasToBlob(out, "image/png")
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        revoked = url;
        setResult({ url, blob, size: blob.size });
      })
      .catch(() => setError("Processing failed."));

    return () => {
      if (revoked) URL.revokeObjectURL(revoked);
    };
  }, [original, target, tolerance, feather]);

  const sampleColor = (e: React.MouseEvent<HTMLImageElement>) => {
    const canvas = srcCanvasRef.current;
    if (!canvas || !original) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * original.w);
    const y = Math.floor(((e.clientY - rect.top) / rect.height) * original.h);
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const [r, g, b] = ctx.getImageData(x, y, 1, 1).data;
    setTarget({ r, g, b });
  };

  return (
    <div className="flex flex-col gap-4">
      {!original ? (
        <ImagePicker onFile={onFile} label="Drop an image (solid background works best)" />
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-1.5 text-xs text-foreground-muted">
              Key color
              <input
                type="color"
                value={toHex(target)}
                onChange={(e) => setTarget(fromHex(e.target.value))}
              />
            </label>
            <label className="flex items-center gap-2 text-xs text-foreground-muted">
              Tolerance {tolerance}
              <input
                type="range"
                min={0}
                max={200}
                value={tolerance}
                onChange={(e) => setTolerance(Number(e.target.value))}
              />
            </label>
            <label className="flex items-center gap-2 text-xs text-foreground-muted">
              Soft edge {feather}
              <input
                type="range"
                min={0}
                max={100}
                value={feather}
                onChange={(e) => setFeather(Number(e.target.value))}
              />
            </label>
            <span className="text-[11px] text-foreground-subtle">
              Tip: click the original to pick the background color.
            </span>
            <Button variant="ghost" size="sm" onClick={() => setOriginal(null)}>
              Choose another
            </Button>
          </div>

          {error && <p className="text-sm text-danger">{error}</p>}

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <figure className="overflow-hidden rounded-lg border border-border bg-surface">
              <figcaption className="border-b border-border bg-surface-secondary px-3 py-1.5 text-xs text-foreground-muted">
                Original — click to pick color
              </figcaption>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={original.dataUri}
                alt="Original"
                onClick={sampleColor}
                className="max-h-[50vh] w-full cursor-crosshair object-contain"
              />
            </figure>

            <figure className="overflow-hidden rounded-lg border border-border bg-surface">
              <figcaption className="flex items-center justify-between border-b border-border bg-surface-secondary px-3 py-1.5 text-xs text-foreground-muted">
                <span>Result (transparent)</span>
                <span>{result ? formatBytes(result.size) : "…"}</span>
              </figcaption>
              <div className="flex items-center justify-center p-3" style={CHECKER}>
                {result && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={result.url}
                    alt="Result with transparent background"
                    className="max-h-[50vh] max-w-full object-contain"
                  />
                )}
              </div>
            </figure>
          </div>

          {result && (
            <div>
              <Button
                variant="primary"
                onClick={() => downloadBlob(result.blob, "no-background.png")}
              >
                Download PNG ({formatBytes(result.size)})
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
