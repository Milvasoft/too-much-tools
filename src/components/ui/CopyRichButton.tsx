"use client";

import { useEffect, useState } from "react";
import { Button, type ButtonProps } from "./Button";

interface CopyRichButtonProps extends Omit<ButtonProps, "onClick" | "children"> {
  /** Rendered HTML to place on the clipboard as rich text. */
  html: string;
  /** Plain-text fallback (e.g. the Markdown source). */
  plain: string;
  label?: string;
}

/**
 * Copies formatted content to the clipboard as BOTH `text/html` and
 * `text/plain`. Pasting into rich editors (Notion, Google Docs, Word, email)
 * keeps the formatting; pasting into a plain field yields the fallback text.
 */
export function CopyRichButton({
  html,
  plain,
  label = "Copy",
  ...props
}: CopyRichButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
        const item = new ClipboardItem({
          "text/html": new Blob([html], { type: "text/html" }),
          "text/plain": new Blob([plain], { type: "text/plain" }),
        });
        await navigator.clipboard.write([item]);
      } else {
        await navigator.clipboard.writeText(plain);
      }
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Button onClick={copy} disabled={!html} {...props}>
      {copied ? "Copied" : label}
    </Button>
  );
}
