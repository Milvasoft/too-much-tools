import type { ToolContent, ToolDefinition } from "@/lib/tool-sdk";
import { getCategory } from "@/lib/tool-sdk";
import { SITE } from "@/lib/site";

/**
 * Schema.org graphs for the pages that have one.
 *
 * Kept in a single module so the shapes stay consistent and the `@id` values
 * actually line up: the WebSite node is referenced by every page rather than
 * being redeclared with slightly different fields on each one.
 */

type Json = Record<string, unknown>;

const WEBSITE_ID = `${SITE.url}/#website`;

export function websiteNode(): Json {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    inLanguage: "en",
  };
}

function breadcrumbNode(trail: { name: string; path: string }[]): Json {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}

/** WebApplication + breadcrumbs + FAQ for a single tool page. */
export function toolPageGraph(def: ToolDefinition, content?: ToolContent): Json {
  const category = getCategory(def.category);
  const url = `${SITE.url}/tools/${def.id}`;

  const graph: Json[] = [
    websiteNode(),
    {
      "@type": "WebApplication",
      "@id": `${url}#app`,
      name: def.name,
      url,
      description: content?.metaDescription ?? def.description,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript.",
      // A free tool with no sign-up: say so in a way aggregators can read.
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      isPartOf: { "@id": WEBSITE_ID },
      ...(def.keywords.length ? { keywords: def.keywords.join(", ") } : {}),
    },
    breadcrumbNode([
      { name: "Tools", path: "/" },
      ...(category
        ? [{ name: category.name, path: `/tools/category/${category.id}` }]
        : []),
      { name: def.name, path: `/tools/${def.id}` },
    ]),
  ];

  if (content?.faq.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: content.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/** CollectionPage + ItemList + breadcrumbs for a category landing page. */
export function categoryPageGraph(
  categoryId: string,
  categoryName: string,
  description: string,
  defs: ToolDefinition[],
): Json {
  const url = `${SITE.url}/tools/category/${categoryId}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteNode(),
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name: categoryName,
        description,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: defs.length,
          itemListElement: defs.map((def, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: def.name,
            url: `${SITE.url}/tools/${def.id}`,
          })),
        },
      },
      breadcrumbNode([
        { name: "Tools", path: "/" },
        { name: categoryName, path: `/tools/category/${categoryId}` },
      ]),
    ],
  };
}

/** WebSite + the category index for the homepage. */
export function homePageGraph(
  categories: { id: string; name: string; count: number }[],
): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteNode(),
      {
        "@type": "CollectionPage",
        "@id": `${SITE.url}/#page`,
        url: SITE.url,
        name: `${SITE.name}, ${SITE.tagline}`,
        description: SITE.description,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: categories.length,
          itemListElement: categories.map((category, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `${category.name} (${category.count} tools)`,
            url: `${SITE.url}/tools/category/${category.id}`,
          })),
        },
      },
    ],
  };
}

/** Serialize a graph for a `<script type="application/ld+json">` tag. */
export function jsonLdScript(graph: Json): string {
  // `<` is escaped so the payload can never close the surrounding script tag.
  return JSON.stringify(graph).replace(/</g, "\\u003c");
}
