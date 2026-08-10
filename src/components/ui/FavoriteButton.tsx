"use client";

import { useFavorites } from "@/lib/preferences/hooks";
import { cn } from "./cn";

export function FavoriteButton({
  toolId,
  className,
}: {
  toolId: string;
  className?: string;
}) {
  const { isFavorite, toggle } = useFavorites();
  const active = isFavorite(toolId);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(toolId);
      }}
      aria-pressed={active}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      title={active ? "Remove from favorites" : "Add to favorites"}
      className={cn(
        "inline-flex h-7 w-7 items-center justify-center rounded-md text-sm transition-colors hover:bg-surface-secondary",
        active ? "text-accent" : "text-foreground-subtle hover:text-foreground",
        className,
      )}
    >
      {active ? "★" : "☆"}
    </button>
  );
}
