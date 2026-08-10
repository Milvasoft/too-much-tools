"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES, getCategory } from "@/lib/tool-sdk";
import { getAllDefinitions, getDefinition, searchTools } from "@/lib/registry";
import { useFavorites, useRecents } from "@/lib/preferences/hooks";
import { stageTransfer } from "@/lib/transfer/transfer";
import { detectContent } from "@/tools/smart-paste/logic";
import { cn } from "@/components/ui/cn";
import { ToolCard } from "./ToolCard";

type Filter =
  | { type: "all" }
  | { type: "category"; id: string }
  | { type: "tag"; id: string };

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-foreground-subtle">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "h-7 rounded-full border px-3 text-xs font-medium transition-colors",
        active
          ? "border-accent bg-accent text-accent-foreground"
          : "border-border bg-surface text-foreground-muted hover:bg-surface-secondary hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

export function HomeBrowser() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>({ type: "all" });
  const router = useRouter();
  const allDefs = useMemo(() => getAllDefinitions(), []);
  const { favorites } = useFavorites();
  const { recents } = useRecents();

  // Read an initial filter from the URL (?category= / ?tag=) — lets the tool
  // page breadcrumb and shared links deep-link into a filtered view.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const c = p.get("category");
    const t = p.get("tag");
    if (c) setFilter({ type: "category", id: c });
    else if (t) setFilter({ type: "tag", id: t });
  }, []);

  const applyFilter = (next: Filter) => {
    setFilter(next);
    const url =
      next.type === "all"
        ? "/"
        : `/?${next.type}=${encodeURIComponent(next.id)}`;
    window.history.replaceState(null, "", url);
  };

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const d of allDefs) for (const t of d.tags ?? []) set.add(t);
    return [...set].sort();
  }, [allDefs]);

  const byId = useMemo(() => new Map(allDefs.map((d) => [d.id, d])), [allDefs]);
  const recentDefs = recents.map((id) => byId.get(id)).filter(Boolean);
  const favoriteDefs = favorites.map((id) => byId.get(id)).filter(Boolean);

  const results = useMemo(
    () => (query.trim() ? searchTools(query, allDefs) : []),
    [query, allDefs],
  );

  // Smart paste: if the search text looks like pasted content, offer to open it.
  const smart = useMemo(
    () => (query.trim().length >= 8 ? detectContent(query) : []),
    [query],
  );
  const openIn = (toolId: string) => {
    stageTransfer({ toolId, value: query });
    router.push(`/tools/${toolId}`);
  };

  const filtered = useMemo(() => {
    if (filter.type === "category")
      return allDefs.filter((d) => d.category === filter.id);
    if (filter.type === "tag")
      return allDefs.filter((d) => d.tags?.includes(filter.id));
    return [];
  }, [filter, allDefs]);

  const filterTitle =
    filter.type === "category"
      ? (getCategory(filter.id as never)?.name ?? filter.id)
      : filter.type === "tag"
        ? `#${filter.id}`
        : "";

  return (
    <div>
      <div className="mb-5">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tools…  (or press Ctrl/⌘ K anywhere)"
          aria-label="Search tools"
          className="h-11 w-full rounded-lg border border-border bg-surface px-4 text-sm text-foreground outline-none transition-colors placeholder:text-foreground-subtle focus:border-accent"
        />
      </div>

      {/* Category / tag filters */}
      <div className="mb-6 flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Chip active={filter.type === "all"} onClick={() => applyFilter({ type: "all" })}>
            All
          </Chip>
          {CATEGORIES.map((c) => (
            <Chip
              key={c.id}
              active={filter.type === "category" && filter.id === c.id}
              onClick={() => applyFilter({ type: "category", id: c.id })}
            >
              {c.name}
            </Chip>
          ))}
        </div>
        {allTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] uppercase tracking-wide text-foreground-subtle">
              Tags
            </span>
            {allTags.map((t) => (
              <Chip
                key={t}
                active={filter.type === "tag" && filter.id === t}
                onClick={() => applyFilter({ type: "tag", id: t })}
              >
                {t}
              </Chip>
            ))}
          </div>
        )}
      </div>

      {query.trim() && smart.length > 0 && (
        <div className="mb-6 rounded-lg border border-accent bg-accent-muted p-3">
          <div className="mb-2 text-sm font-semibold text-foreground">
            Detected: {smart[0].label}
          </div>
          <div className="flex flex-wrap gap-2">
            {smart[0].toolIds.slice(0, 6).map((id) => {
              const def = getDefinition(id);
              return def ? (
                <button
                  key={id}
                  onClick={() => openIn(id)}
                  className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-accent"
                >
                  {def.name} →
                </button>
              ) : null;
            })}
          </div>
        </div>
      )}

      {query.trim() ? (
        <Section title={`${results.length} result${results.length === 1 ? "" : "s"}`}>
          {results.length ? (
            <Grid>
              {results.map((r) => (
                <ToolCard key={r.definition.id} definition={r.definition} />
              ))}
            </Grid>
          ) : (
            <p className="text-sm text-foreground-muted">No tools match “{query}”.</p>
          )}
        </Section>
      ) : filter.type !== "all" ? (
        <Section title={`${filterTitle} · ${filtered.length} tool${filtered.length === 1 ? "" : "s"}`}>
          {filtered.length ? (
            <Grid>
              {filtered.map((d) => (
                <ToolCard key={d.id} definition={d} />
              ))}
            </Grid>
          ) : (
            <p className="text-sm text-foreground-muted">No tools here yet.</p>
          )}
        </Section>
      ) : (
        <>
          {recentDefs.length > 0 && (
            <Section title="Recently used">
              <Grid>
                {recentDefs.map((d) => (
                  <ToolCard key={d!.id} definition={d!} />
                ))}
              </Grid>
            </Section>
          )}

          {favoriteDefs.length > 0 && (
            <Section title="Favorites">
              <Grid>
                {favoriteDefs.map((d) => (
                  <ToolCard key={d!.id} definition={d!} />
                ))}
              </Grid>
            </Section>
          )}

          {CATEGORIES.map((category) => {
            const defs = allDefs.filter((d) => d.category === category.id);
            if (defs.length === 0) return null;
            return (
              <Section key={category.id} title={category.name}>
                <Grid>
                  {defs.map((d) => (
                    <ToolCard key={d.id} definition={d} />
                  ))}
                </Grid>
              </Section>
            );
          })}
        </>
      )}
    </div>
  );
}
