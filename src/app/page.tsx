import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { getAllDefinitions, getDefinitionsByCategory } from "@/lib/registry";
import { CATEGORIES } from "@/lib/tool-sdk";
import { homePageGraph, jsonLdScript } from "@/lib/content/structured-data";
import { HomeBrowser } from "@/components/home/HomeBrowser";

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
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          {count} developer tools that run in your browser
        </h1>
        <div className="mt-3 max-w-3xl space-y-3 text-sm leading-relaxed text-foreground-muted">
          <p>
            {SITE.name} is a collection of {count} free utilities for the small jobs that
            interrupt a working day: formatting JSON, decoding a JWT, testing a regular
            expression, reading a cron expression, converting a C# class to TypeScript. No
            account, no ads, no upload step.
          </p>
          <p>
            Most online developer tools work by posting whatever you paste to a server.
            That is fine for a throwaway string and much less fine for a production token,
            a connection string or a customer record. These tools are plain client-side
            code, so there is no server to send anything to, and every tool is labelled
            with where it runs.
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

      <HomeBrowser />
    </div>
  );
}
