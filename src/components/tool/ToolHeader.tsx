import { AppLink as Link } from "@/components/util/AppLink";
import type { ToolDefinition } from "@/lib/tool-sdk";
import { getCategory } from "@/lib/tool-sdk";
import { ExecutionBadge } from "@/components/ui/ExecutionBadge";
import { FavoriteButton } from "@/components/ui/FavoriteButton";

export function ToolHeader({ definition }: { definition: ToolDefinition }) {
  const category = getCategory(definition.category);

  return (
    <header className="mb-4 border-b border-border pb-4">
      <nav
        aria-label="Breadcrumb"
        className="mb-1.5 flex items-center gap-2 text-xs text-foreground-subtle"
      >
        <Link href="/" className="hover:text-foreground">
          Tools
        </Link>
        <span aria-hidden>/</span>
        {category ? (
          <Link href={`/tools/category/${category.id}`} className="hover:text-foreground">
            {category.name}
          </Link>
        ) : null}
      </nav>

      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            {definition.name}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-foreground-muted">
            {definition.description}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <ExecutionBadge execution={definition.execution} variant="interactive" />
          <FavoriteButton toolId={definition.id} />
        </div>
      </div>
    </header>
  );
}
