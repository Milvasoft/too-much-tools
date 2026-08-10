import type { ToolExecution } from "@/lib/tool-sdk";
import { cn } from "./cn";

const CONFIG: Record<
  ToolExecution,
  { label: string; detail: string; dot: string }
> = {
  local: {
    label: "Local",
    detail: "Runs entirely in your browser — your data never leaves your device.",
    dot: "bg-success",
  },
  server: {
    label: "Server",
    detail: "This operation requires server processing.",
    dot: "bg-warning",
  },
  hybrid: {
    label: "Hybrid",
    detail: "Runs locally by default; some features may use the server.",
    dot: "bg-warning",
  },
};

/**
 * Privacy indicator sourced entirely from a tool's `execution` metadata — never
 * written by hand per page.
 *
 * - "compact":     dot + label, with the detail as a native tooltip (cards).
 * - "interactive": dot + label, and the detail text reveals inline on hover
 *                  (tool page header).
 * - "full":        dot + label + detail always shown.
 */
export function ExecutionBadge({
  execution,
  variant = "compact",
  className,
}: {
  execution: ToolExecution;
  variant?: "compact" | "interactive" | "full";
  className?: string;
}) {
  const c = CONFIG[execution];

  if (variant === "full") {
    return (
      <div
        className={cn(
          "flex items-start gap-2.5 rounded-md border border-border bg-surface-secondary px-3 py-2",
          className,
        )}
      >
        <span className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", c.dot)} />
        <div className="text-xs leading-relaxed">
          <span className="font-semibold text-foreground">{c.label}</span>
          <span className="text-foreground-muted"> — {c.detail}</span>
        </div>
      </div>
    );
  }

  if (variant === "interactive") {
    return (
      <span
        className={cn(
          "group inline-flex items-center gap-1.5 rounded-full border border-border px-2 py-0.5 text-[11px] font-medium text-foreground-muted transition-colors hover:bg-surface-secondary",
          className,
        )}
      >
        <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", c.dot)} />
        {c.label}
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-foreground-subtle opacity-0 transition-all duration-200 group-hover:max-w-md group-hover:opacity-100">
          <span className="pl-1">— {c.detail}</span>
        </span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border px-2 py-0.5 text-[11px] font-medium text-foreground-muted",
        className,
      )}
      title={c.detail}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", c.dot)} />
      {c.label}
    </span>
  );
}
