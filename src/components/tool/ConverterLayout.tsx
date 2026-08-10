"use client";

import { cn } from "@/components/ui/cn";

/**
 * Two-column input/output layout used by converter-style tools. Collapses to a
 * single vertical column on small screens. The optional center rail is for a
 * convert action / direction toggle.
 */
export function ConverterLayout({
  input,
  output,
  center,
  className,
}: {
  input: React.ReactNode;
  output: React.ReactNode;
  center?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr]",
        className,
      )}
    >
      <div className="flex min-w-0 flex-col">{input}</div>
      <div className="flex items-center justify-center lg:flex-col">
        {center}
      </div>
      <div className="flex min-w-0 flex-col">{output}</div>
    </div>
  );
}
