import type { Metadata } from "next";
import { AppLink as Link } from "@/components/util/AppLink";
import { SITE } from "@/lib/site";
import { getAllDefinitions, getDefinitionsByCategory } from "@/lib/registry";
import { CATEGORIES } from "@/lib/tool-sdk";
import { homePageGraph, jsonLdScript } from "@/lib/content/structured-data";
import { HomeBrowser } from "@/components/home/HomeBrowser";
import { GitHubIcon } from "@/components/layout/icons";

export const metadata: Metadata = {
  // `absolute` because the layout template would otherwise append the site
  // name to a title that already starts with it.
  title: { absolute: `${SITE.name}, free developer tools that run locally` },
  description: SITE.description,
  alternates: { canonical: SITE.url },
};

export default function HomePage() {
  const count = getAllDefinitions().length;
  const categories = CATEGORIES.map((category) => ({
    ...category,
    count: getDefinitionsByCategory(category.id).length,
  })).filter((category) => category.count > 0);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(homePageGraph(categories)) }}
      />

      <div className="mb-8 border-b border-border pb-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              {count} developer tools that run in your browser
            </h1>
            <div className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground-muted">
              <p>
                {SITE.name} is a collection of {count} free utilities for the small jobs
                that interrupt a working day: formatting JSON, decoding a JWT, testing a
                regular expression, reading a cron expression, converting a C# class to
                TypeScript. No account, no ads, no upload step.
              </p>
            </div>

            <nav aria-labelledby="browse-by-category" className="mt-5">
              <h2 id="browse-by-category" className="sr-only">
                Browse by category
              </h2>
              <ul className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`/tools/category/${category.id}`}
                      className="inline-flex h-8 items-center rounded-full border border-border bg-surface px-3 text-xs text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground"
                    >
                      {category.name}
                      <span className="ml-1.5 text-foreground-subtle">{category.count}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <aside className="w-full shrink-0 lg:w-72">
            <a
              href={SITE.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-2 rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent"
            >
              <div className="flex items-center gap-2 text-foreground">
                <GitHubIcon className="h-5 w-5" />
                <span className="font-semibold">Enjoying {SITE.name}?</span>
              </div>
              <p className="text-sm text-foreground-muted">
                It&apos;s free and open source. A star on GitHub helps other developers
                find it, thank you!
              </p>
              <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-accent group-hover:underline">
                ★ Star on GitHub →
              </span>
            </a>
          </aside>
        </div>
      </div>

      <HomeBrowser />
    </div>
  );
}
