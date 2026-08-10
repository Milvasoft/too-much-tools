"use client";

import { useMemo, useRef, useState } from "react";
import { CATEGORIES } from "@/lib/tool-sdk";
import { getAllDefinitions, searchTools } from "@/lib/registry";
import { useFavorites, useRecents } from "@/lib/preferences/hooks";
import { ToolCard } from "./ToolCard";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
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

export function HomeBrowser() {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const allDefs = useMemo(() => getAllDefinitions(), []);
  const { favorites } = useFavorites();
  const { recents } = useRecents();

  const results = useMemo(
    () => (query.trim() ? searchTools(query, allDefs) : []),
    [query, allDefs],
  );

  const byId = useMemo(
    () => new Map(allDefs.map((d) => [d.id, d])),
    [allDefs],
  );
  const recentDefs = recents.map((id) => byId.get(id)).filter(Boolean);
  const favoriteDefs = favorites.map((id) => byId.get(id)).filter(Boolean);

  return (
    <div>
      <div className="mb-8">
        <div className="relative">
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools…  (or press Ctrl/⌘ K anywhere)"
            aria-label="Search tools"
            className="h-11 w-full rounded-lg border border-border bg-surface px-4 text-sm text-foreground outline-none transition-colors placeholder:text-foreground-subtle focus:border-accent"
          />
        </div>
      </div>

      {query.trim() ? (
        <Section title={`${results.length} result${results.length === 1 ? "" : "s"}`}>
          {results.length ? (
            <Grid>
              {results.map((r) => (
                <ToolCard key={r.definition.id} definition={r.definition} />
              ))}
            </Grid>
          ) : (
            <p className="text-sm text-foreground-muted">
              No tools match “{query}”.
            </p>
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
