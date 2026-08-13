import { AppLink as Link } from "@/components/util/AppLink";
import type { ToolDefinition } from "@/lib/tool-sdk";
import { ExecutionBadge } from "@/components/ui/ExecutionBadge";
import { FavoriteButton } from "@/components/ui/FavoriteButton";

export function ToolCard({ definition }: { definition: ToolDefinition }) {
  return (
    <div className="group relative flex flex-col rounded-lg border border-border bg-surface p-3 transition-colors hover:border-border-strong hover:bg-surface-secondary">
      <div className="mb-1 flex items-start justify-between gap-2">
        <Link
          href={`/tools/${definition.id}`}
          className="text-sm font-medium text-foreground after:absolute after:inset-0"
        >
          {definition.name}
        </Link>
        <div className="relative z-10">
          <FavoriteButton toolId={definition.id} />
        </div>
      </div>
      <p className="mb-2 line-clamp-2 text-xs text-foreground-muted">
        {definition.description}
      </p>
      <div className="mt-auto">
        <ExecutionBadge execution={definition.execution} />
      </div>
    </div>
  );
}
