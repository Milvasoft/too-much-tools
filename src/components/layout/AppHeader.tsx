"use client";

import { AppLink as Link } from "@/components/util/AppLink";
import Image from "next/image";
import { useCommandPalette } from "@/components/command-palette/CommandPaletteProvider";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { InstallButton } from "@/components/pwa/InstallButton";
import { usePreference } from "@/lib/preferences/hooks";
import { isMac } from "@/lib/util/platform";
import { useEffect, useState } from "react";
import { GitHubIcon, HomeIcon, MenuIcon, SearchIcon } from "./icons";

export function AppHeader() {
  const { open } = useCommandPalette();
  const [collapsed, setCollapsed] = usePreference("sidebarCollapsed");
  const [mac, setMac] = useState(false);
  useEffect(() => setMac(isMac()), []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="flex h-14 items-center gap-3 px-4">
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border text-foreground-muted transition-colors hover:bg-surface-secondary hover:text-foreground"
          aria-label={collapsed ? "Open sidebar" : "Close sidebar"}
          aria-pressed={!collapsed}
        >
          <MenuIcon className="h-[18px] w-[18px]" />
        </button>

        <Link
          href="/"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border text-foreground-muted transition-colors hover:bg-surface-secondary hover:text-foreground"
          aria-label="Home"
          title="Home"
        >
          <HomeIcon className="h-[18px] w-[18px]" />
        </Link>

        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 font-semibold tracking-tight max-sm:hidden"
        >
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

        {/* Spacer pushes the search + theme + GitHub cluster to the right. */}
        <div className="flex-1" />

        <button
          type="button"
          onClick={open}
          className="flex h-9 w-64 shrink-0 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-sm text-foreground-subtle transition-colors hover:border-border-strong hover:bg-surface-secondary sm:w-80 lg:w-96"
          aria-label="Open command palette"
        >
          <SearchIcon className="h-4 w-4 shrink-0" />
          <span>Search tools…</span>
          <kbd className="ml-auto rounded border border-border bg-surface-secondary px-1.5 py-0.5 font-mono text-[10px] text-foreground-subtle">
            {mac ? "⌘" : "Ctrl"} K
          </kbd>
        </button>

        <div className="flex shrink-0 items-center gap-2">
          <InstallButton />
          <ThemeToggle />
          <a
            href="https://github.com/Milvasoft/too-much-tools"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-foreground-muted transition-colors hover:bg-surface-secondary hover:text-foreground"
            aria-label="GitHub repository"
            title="GitHub"
          >
            <GitHubIcon className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>
    </header>
  );
}
