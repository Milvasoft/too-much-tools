import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDefinition, getEntry, getToolIds } from "@/lib/registry";
import { getCategory } from "@/lib/tool-sdk";
import { ToolHeader } from "@/components/tool/ToolHeader";
import { ToolRunner } from "@/components/tool/ToolRunner";
import { SITE } from "@/lib/site";

interface PageProps {
  params: Promise<{ toolId: string }>;
}

/** Pre-render a route for every registered tool (SSG + SEO). */
export function generateStaticParams() {
  return getToolIds().map((toolId) => ({ toolId }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { toolId } = await params;
  const def = getDefinition(toolId);
  if (!def) return {};

  const category = getCategory(def.category);
  const title = `${def.name}${category ? ` — ${category.name} Tool` : ""}`;
  const url = `${SITE.url}/tools/${def.id}`;

  return {
    title,
    description: def.description,
    keywords: def.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: `${def.name} — ${SITE.name}`,
      description: def.description,
      url,
      type: "website",
    },
  };
}

export default async function ToolPage({ params }: PageProps) {
  const { toolId } = await params;
  const entry = getEntry(toolId);
  if (!entry) notFound();

  const def = entry.definition;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: def.name,
    description: def.description,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    url: `${SITE.url}/tools/${def.id}`,
    offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
  };

  return (
    <div className="mx-auto max-w-[1560px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolHeader definition={entry.definition} />
      <ToolRunner toolId={entry.definition.id} />
    </div>
  );
}
