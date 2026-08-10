"use client";

import Link from "next/link";
import Image from "next/image";
import { useCommandPalette } from "@/components/command-palette/CommandPaletteProvider";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { isMac } from "@/lib/util/platform";
import { useEffect, useState } from "react";

export function AppHeader() {
  const { open } = useCommandPalette();
  const [mac, setMac] = useState(false);
  useEffect(() => setMac(isMac()), []);

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1760px] items-center gap-4 px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <Image
            src="/tmt.png"
            alt="Too Much Tools logo"
            width={28}
            height={28}
            priority
            className="h-7 w-7"
          />
          <span className="text-foreground">Too Much Tools</span>
        </Link>

        <div className="flex-1" />

        <button
          type="button"
          onClick={open}
          className="inline-flex h-8 items-center gap-2 rounded-md border border-border bg-surface px-2.5 text-xs text-foreground-muted transition-colors hover:bg-surface-secondary"
          aria-label="Open command palette"
        >
          <span>Search tools</span>
          <kbd className="rounded border border-border bg-surface-secondary px-1 py-0.5 font-mono text-[10px] text-foreground-subtle">
            {mac ? "⌘" : "Ctrl"} K
          </kbd>
        </button>

        <ThemeToggle />

        <a
          href="https://github.com/toomuch-tools/toomuch-tools"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden text-xs text-foreground-muted transition-colors hover:text-foreground sm:inline"
        >
          GitHub
        </a>
      </div>
    </header>
  );
}
