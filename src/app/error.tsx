"use client";

import { AppLink as Link } from "@/components/util/AppLink";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Client-side only; never sends the error anywhere (privacy).
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-md py-20 text-center">
      <p className="text-sm font-semibold text-danger">Something went wrong</p>
      <h1 className="mt-2 text-xl font-semibold text-foreground">
        This tool hit an unexpected error
      </h1>
      <p className="mt-2 text-sm text-foreground-muted">
        Your data stays in your browser, nothing was sent anywhere. Try again, or
        head back to all tools.
      </p>
      <div className="mt-6 flex items-center justify-center gap-2">
        <button
          onClick={reset}
          className="inline-flex h-9 items-center rounded-md bg-accent px-4 text-sm font-medium text-accent-foreground hover:bg-accent-hover"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex h-9 items-center rounded-md border border-border bg-surface px-4 text-sm font-medium text-foreground hover:bg-surface-secondary"
        >
          All tools
        </Link>
      </div>
    </div>
  );
}
