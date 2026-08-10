"use client";

import { useEffect, useMemo, useState } from "react";
import type { ToolComponentProps } from "@/lib/tool-sdk";
import { getDefinition } from "@/lib/registry";
import { ToolEditor } from "@/components/tool/ToolEditor";
import { ImagePicker } from "@/components/tool/ImagePicker";
import { CopyButton } from "@/components/ui/CopyButton";
import { SendToMenu } from "@/components/tool/SendToMenu";
import { cn } from "@/components/ui/cn";
import {
  fileToDataUri,
  formatBytes,
  loadImage,
  parseImageInput,
} from "@/lib/image/imageUtils";

type Mode = "decode" | "encode";

export default function Base64ImageTool({ initialInput }: ToolComponentProps) {
  const [mode, setMode] = useState<Mode>("decode");
  const [showInput, setShowInput] = useState(true);
  const [input, setInput] = useState(initialInput ?? "");
  const [encoded, setEncoded] = useState("");
  const [dims, setDims] = useState<{ w: number; h: number } | null>(null);
  const definition = getDefinition("base64-image")!;

  useEffect(() => {
    if (initialInput !== undefined) setInput(initialInput);
  }, [initialInput]);

  const decoded = useMemo(() => {
    if (mode !== "decode" || !input.trim()) return { dataUri: "", error: null as string | null };
    try {
      return { dataUri: parseImageInput(input).dataUri, error: null };
    } catch (e) {
      return { dataUri: "", error: e instanceof Error ? e.message : "Invalid image" };
    }
  }, [mode, input]);

  const currentUri = mode === "decode" ? decoded.dataUri : encoded;

  // Measure the rendered image.
  useEffect(() => {
    setDims(null);
    if (!currentUri) return;
    let cancelled = false;
    loadImage(currentUri)
      .then((img) => !cancelled && setDims({ w: img.naturalWidth, h: img.naturalHeight }))
      .catch(() => !cancelled && setDims(null));
    return () => {
      cancelled = true;
    };
  }, [currentUri]);

  const onFile = async (file: File) => {
    setEncoded(await fileToDataUri(file));
  };

  const approxBytes = currentUri
    ? Math.floor((currentUri.split(",")[1]?.length ?? 0) * 0.75)
    : 0;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex overflow-hidden rounded-md border border-border">
          {(["decode", "encode"] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`h-8 px-3 text-sm font-medium transition-colors ${
                mode === m
                  ? "bg-accent text-accent-foreground"
                  : "bg-surface text-foreground-muted hover:bg-surface-secondary"
              }`}
            >
              {m === "decode" ? "Base64 → Image" : "Image → Base64"}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowInput((v) => !v)}
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium text-foreground-muted transition-colors hover:bg-surface-secondary hover:text-foreground"
        >
          {showInput ? "Hide input" : "Show input"}
        </button>
      </div>

      <div
        className={cn(
          "grid grid-cols-1 gap-3",
          showInput ? "lg:grid-cols-2" : "lg:grid-cols-1",
        )}
      >
        {!showInput ? null : mode === "decode" ? (
          <ToolEditor
            label="Base64 / data URI"
            value={input}
            onChange={setInput}
            minRows={18}
            placeholder="Paste a data URI or Base64 image string…"
            footer={decoded.error ? <span className="text-danger">{decoded.error}</span> : undefined}
          />
        ) : encoded ? (
          <ToolEditor
            label="data URI"
            value={encoded}
            readOnly
            minRows={18}
            actions={
              <>
                <CopyButton size="sm" variant="ghost" value={encoded} />
                <SendToMenu source={definition} value={encoded} />
              </>
            }
          />
        ) : (
          <ImagePicker onFile={onFile} />
        )}

        <figure className="flex min-h-[200px] flex-col overflow-hidden rounded-lg border border-border bg-surface">
          <figcaption className="flex items-center justify-between border-b border-border bg-surface-secondary px-3 py-1.5 text-xs text-foreground-muted">
            <span>Preview</span>
            <span>
              {dims ? `${dims.w}×${dims.h}` : ""}{" "}
              {currentUri ? `· ~${formatBytes(approxBytes)}` : ""}
            </span>
          </figcaption>
          <div className="flex flex-1 items-center justify-center p-3">
            {currentUri ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={currentUri} alt="Preview" className="max-h-[50vh] max-w-full object-contain" />
            ) : (
              <span className="text-sm text-foreground-subtle">
                {mode === "decode" ? "Paste image data to preview." : "Choose an image."}
              </span>
            )}
          </div>
        </figure>
      </div>
    </div>
  );
}
