import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDefinition, getEntry, getToolIds } from "@/lib/registry";
import { getToolContent } from "@/lib/content";
import { jsonLdScript, toolPageGraph } from "@/lib/content/structured-data";
import { ToolHeader } from "@/components/tool/ToolHeader";
import { ToolRunner } from "@/components/tool/ToolRunner";
import { ToolPageContent } from "@/components/tool/ToolPageContent";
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

  const content = getToolContent(def.id);
  // `content.title` is written for the search result (keyword first, ~40
  // characters); the display name is the fallback until content is written.
  const title = content?.title ?? def.name;
  const description = content?.metaDescription ?? def.description;
  const url = `${SITE.url}/tools/${def.id}`;

  return {
    title,
    description,
    keywords: def.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: `${def.name}, ${SITE.name}`,
      description,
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
  const content = getToolContent(def.id);

  return (
    <div className="mx-auto max-w-[1560px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(toolPageGraph(def, content)) }}
      />
      <ToolHeader definition={def} />
      <ToolRunner toolId={def.id} />
      <ToolPageContent definition={def} content={content} />
    </div>
  );
}
