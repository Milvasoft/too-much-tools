"use client";

import { Component, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";

interface Props {
  children: ReactNode;
}
interface State {
  error: Error | null;
}

/**
 * Isolates a single tool: if it throws during render, we show an inline
 * fallback instead of crashing the whole page. Reset via `key` on the tool id
 * (see ToolRunner) so switching tools clears the error.
 */
export class ToolErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error) {
    console.error(error);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="rounded-lg border border-border bg-surface p-6">
          <p className="text-sm font-semibold text-danger">This tool crashed</p>
          <p className="mt-1 text-sm text-foreground-muted">
            An unexpected error occurred while running the tool. Your input stayed
            in your browser.
          </p>
          <pre className="mt-3 max-h-32 overflow-auto rounded bg-surface-secondary px-3 py-2 font-mono text-xs text-foreground-muted">
            {this.state.error.message}
          </pre>
          <Button
            className="mt-3"
            variant="primary"
            size="sm"
            onClick={() => this.setState({ error: null })}
          >
            Try again
          </Button>
        </div>
      );
    }
    return this.props.children;
  }
}
