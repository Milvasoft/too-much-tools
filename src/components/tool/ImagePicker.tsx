"use client";

import { useRef, useState } from "react";
import { cn } from "@/components/ui/cn";

/**
 * Drag-and-drop / click-to-select image picker. Reads the file locally (no
 * upload) and hands the File to the caller.
 */
export function ImagePicker({
  onFile,
  accept = "image/*",
  label = "Drop an image here, or click to choose",
}: {
  onFile: (file: File) => void;
  accept?: string;
  label?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file) onFile(file);
      }}
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-6 py-10 text-center transition-colors",
        dragging
          ? "border-accent bg-accent-muted"
          : "border-border-strong bg-surface hover:bg-surface-secondary",
      )}
    >
      <span className="text-2xl text-foreground-subtle" aria-hidden>
        ⇪
      </span>
      <span className="text-sm text-foreground-muted">{label}</span>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFile(file);
          e.target.value = "";
        }}
      />
    </div>
  );
}
