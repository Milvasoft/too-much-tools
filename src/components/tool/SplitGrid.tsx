"use client";

import { Children } from "react";
import { ResizableSplit } from "./ResizableSplit";

/**
 * Drop-in replacement for a `grid lg:grid-cols-2` wrapper: takes exactly two
 * children (left, right) and lays them out with {@link ResizableSplit}, so any
 * two-pane tool gains a draggable divider and per-pane collapse without
 * restructuring its markup. A third+ child, if present, is ignored.
 */
export function SplitGrid({
  children,
  leftLabel = "Input",
  rightLabel = "Output",
  center,
  className,
}: {
  children: React.ReactNode;
  leftLabel?: string;
  rightLabel?: string;
  center?: React.ReactNode;
  className?: string;
}) {
  const items = Children.toArray(children);
  return (
    <ResizableSplit
      className={className}
      left={items[0] ?? null}
      right={items[1] ?? null}
      center={center}
      leftLabel={leftLabel}
      rightLabel={rightLabel}
    />
  );
}
