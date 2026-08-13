"use client";

import { AppLink as Link } from "@/components/util/AppLink";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { CATEGORIES } from "@/lib/tool-sdk";
import { getAllDefinitions } from "@/lib/registry";
import type { ToolDefinition } from "@/lib/tool-sdk";
import { usePreference, useFavorites } from "@/lib/preferences/hooks";
import { cn } from "@/components/ui/cn";
import { ChevronIcon, StarIcon } from "./icons";

const TOOLS_PREFIX = "/tools/";

export function Sidebar() {
  const [collapsed, setCollapsed] = usePreference("sidebarCollapsed");
  const [collapsedCats, setCollapsedCats] = usePreference("collapsedCategories");
  const { favorites } = useFavorites();
  const pathname = usePathname();

  const activeId = pathname?.startsWith(TOOLS_PREFIX)
    ? decodeURIComponent(pathname.slice(TOOLS_PREFIX.length))
    : null;

  const allDefs = useMemo(() => getAllDefinitions(), []);
  const byId = useMemo(() => new Map(allDefs.map((d) => [d.id, d])), [allDefs]);

  const favoriteDefs = favorites
    .map((id) => byId.get(id))
    .filter((d): d is ToolDefinition => Boolean(d));

  const groups = useMemo(
    () =>
      CATEGORIES.map((category) => ({
        category,
        defs: allDefs.filter((d) => d.category === category.id),
      })).filter((g) => g.defs.length > 0),
    [allDefs],
  );

  const toggleCat = (id: string) =>
    setCollapsedCats(
      collapsedCats.includes(id)
        ? collapsedCats.filter((c) => c !== id)
        : [...collapsedCats, id],
    );

  // On the mobile overlay, choosing a tool should dismiss the sidebar.
  const onNavigate = () => {
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches) {
      setCollapsed(true);
    }
  };

  return (
    <>
      {!collapsed && (
        <div
          onClick={() => setCollapsed(true)}
          className="fixed inset-0 top-14 z-20 bg-black/40 lg:hidden"
          aria-hidden
        />
      )}

      <aside
        aria-label="Tool navigation"
        aria-hidden={collapsed}
        className={cn(
          "top-14 z-30 h-[calc(100vh-3.5rem)] shrink-0 overflow-hidden border-border bg-surface",
          "fixed left-0 lg:sticky",
          "transition-[width] duration-300 ease-in-out",
          collapsed ? "w-0 border-r-0" : "w-64 border-r",
        )}
      >
        <nav className="flex h-full w-64 flex-col overflow-y-auto p-3">
          {favoriteDefs.length > 0 && (
            <div className="mb-2">
              <div className="flex items-center gap-1.5 px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-foreground-subtle">
                <StarIcon className="h-3.5 w-3.5" filled />
                Favorites
              </div>
              <ul className="ml-2 border-l border-border pl-1.5">
                {favoriteDefs.map((d) => (
                  <ToolLink
                    key={d.id}
                    def={d}
                    active={d.id === activeId}
                    onNavigate={onNavigate}
                  />
                ))}
              </ul>
            </div>
          )}

          {groups.map(({ category, defs }) => {
            const open = !collapsedCats.includes(category.id);
            return (
              <div key={category.id} className="mb-0.5">
                <button
                  type="button"
                  onClick={() => toggleCat(category.id)}
                  aria-expanded={open}
                  className="group flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-foreground-subtle transition-colors hover:text-foreground"
                >
                  <ChevronIcon
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      open && "rotate-90",
                    )}
                  />
                  <span className="truncate">{category.name}</span>
                  <span className="ml-auto text-foreground-subtle/60 group-hover:text-foreground-subtle">
                    {defs.length}
                  </span>
                </button>

                <div
                  className={cn(
                    "grid transition-[grid-template-rows] duration-200 ease-in-out",
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <ul className="ml-2 border-l border-border pl-1.5">
                      {defs.map((d) => (
                        <ToolLink
                          key={d.id}
                          def={d}
                          active={d.id === activeId}
                          onNavigate={onNavigate}
                        />
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}

function ToolLink({
  def,
  active,
  onNavigate,
}: {
  def: ToolDefinition;
  active: boolean;
  onNavigate: () => void;
}) {
  return (
    <li>
      <Link
        href={`${TOOLS_PREFIX}${def.id}`}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={cn(
          "block truncate rounded-md px-2 py-1.5 text-sm transition-colors",
          active
            ? "bg-accent-muted font-medium text-accent"
            : "text-foreground-muted hover:bg-surface-secondary hover:text-foreground",
        )}
      >
        {def.name}
      </Link>
    </li>
  );
}
