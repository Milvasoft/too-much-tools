"use client";

import { ResizableSplit } from "@/components/tool/ResizableSplit";

/**
 * Two-column input/output layout used by converter-style tools. Panes can be
 * resized by dragging the divider and each collapsed to a strip; on small
 * screens they stack. The optional center rail hosts a convert action /
 * direction toggle. Labels are used on the collapsed strips.
 */
export function ConverterLayout({
  input,
  output,
  center,
  leftLabel = "Input",
  rightLabel = "Output",
  className,
}: {
  input: React.ReactNode;
  output: React.ReactNode;
  center?: React.ReactNode;
  leftLabel?: string;
  rightLabel?: string;
  className?: string;
}) {
  return (
    <ResizableSplit
      className={className}
      left={input}
      right={output}
      center={center}
      leftLabel={leftLabel}
      rightLabel={rightLabel}
    />
  );
}
