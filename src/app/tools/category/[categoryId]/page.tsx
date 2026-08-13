import type { Metadata } from "next";
import { AppLink as Link } from "@/components/util/AppLink";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategory } from "@/lib/tool-sdk";
import type { ToolCategoryId } from "@/lib/tool-sdk";
import { getDefinitionsByCategory } from "@/lib/registry";
import { getCategoryContent } from "@/lib/content";
import { categoryPageGraph, jsonLdScript } from "@/lib/content/structured-data";
import { ToolCard } from "@/components/home/ToolCard";
import { SITE } from "@/lib/site";

interface PageProps {
  params: Promise<{ categoryId: string }>;
}

/**
 * A crawlable page per category. The homepage filters by category too, but it
 * does that with a query string on a client-rendered list, which search engines
 * treat as one page rather than twelve.
 */
export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ categoryId: category.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { categoryId } = await params;
  const category = getCategory(categoryId as ToolCategoryId);
  if (!category) return {};

  const content = getCategoryContent(category.id);
  const url = `${SITE.url}/tools/category/${category.id}`;

  return {
    title: content.title,
    description: content.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${content.title}, ${SITE.name}`,
      description: content.metaDescription,
      url,
      type: "website",
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { categoryId } = await params;
  const category = getCategory(categoryId as ToolCategoryId);
  if (!category) notFound();

  const content = getCategoryContent(category.id);
  const defs = getDefinitionsByCategory(category.id);

  return (
    <div className="mx-auto max-w-[1560px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            categoryPageGraph(category.id, category.name, content.metaDescription, defs),
          ),
        }}
      />

      <div className="mb-8 border-b border-border pb-6">
        <nav
          aria-label="Breadcrumb"
          className="mb-1.5 flex items-center gap-2 text-xs text-foreground-subtle"
        >
          <Link href="/" className="hover:text-foreground">
            Tools
          </Link>
          <span aria-hidden>/</span>
          <span className="text-foreground-muted">{category.name}</span>
        </nav>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          {content.heading}
        </h1>
        <div className="mt-3 max-w-3xl space-y-3 text-sm leading-relaxed text-foreground-muted">
          {content.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-foreground-subtle">
        {defs.length} {category.name} tools
      </h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {defs.map((def) => (
          <ToolCard key={def.id} definition={def} />
        ))}
      </div>

      <nav
        aria-labelledby="other-categories"
        className="mt-12 border-t border-border pt-6"
      >
        <h2
          id="other-categories"
          className="mb-3 text-xs font-semibold uppercase tracking-wide text-foreground-subtle"
        >
          Other categories
        </h2>
        <ul className="flex flex-wrap gap-2">
          {CATEGORIES.filter((other) => other.id !== category.id).map((other) => (
            <li key={other.id}>
              <Link
                href={`/tools/category/${other.id}`}
                className="inline-flex h-8 items-center rounded-full border border-border bg-surface px-3 text-xs text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                {other.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
