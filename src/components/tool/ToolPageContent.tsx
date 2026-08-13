import { AppLink as Link } from "@/components/util/AppLink";
import type { ToolContent, ToolDefinition } from "@/lib/tool-sdk";
import { getCategory } from "@/lib/tool-sdk";
import { getRelatedDefinitions } from "@/lib/content";

/**
 * The written half of a tool page, rendered on the server and below the tool.
 *
 * The tool itself is a client-only component (`ssr: false`), so without this
 * block the page ships an H1, one sentence and an empty div: nothing for a
 * search engine to rank and nothing for a first-time visitor to read while the
 * bundle loads.
 */
export function ToolPageContent({
  definition,
  content,
}: {
  definition: ToolDefinition;
  content?: ToolContent;
}) {
  const related = getRelatedDefinitions(definition.id);
  const category = getCategory(definition.category);

  return (
    <section className="mt-12 border-t border-border pt-8">
      <div className="max-w-3xl space-y-10 text-sm leading-relaxed text-foreground-muted">
        {content ? (
          <>
            <div>
              <h2 className="mb-2 text-base font-semibold text-foreground">
                {content.heading}
              </h2>
              <p>{content.intro}</p>
            </div>

            <div>
              <h2 className="mb-2 text-base font-semibold text-foreground">
                How to use the {definition.name}
              </h2>
              <ol className="list-decimal space-y-1.5 pl-5 marker:text-foreground-subtle">
                {content.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              {content.notes?.length ? (
                <div className="mt-4 space-y-3">
                  {content.notes.map((note) => (
                    <p key={note}>{note}</p>
                  ))}
                </div>
              ) : null}
            </div>

            {content.faq.length ? (
              <div>
                <h2 className="mb-3 text-base font-semibold text-foreground">
                  Frequently asked questions
                </h2>
                <dl className="space-y-4">
                  {content.faq.map((item) => (
                    <div key={item.question}>
                      <dt className="font-medium text-foreground">{item.question}</dt>
                      <dd className="mt-1">{item.answer}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
          </>
        ) : (
          <p>
            {definition.description} It runs entirely in your browser, so nothing you
            paste here is uploaded.
          </p>
        )}

        {related.length ? (
          <nav aria-labelledby="related-tools">
            <h2
              id="related-tools"
              className="mb-3 text-base font-semibold text-foreground"
            >
              Related tools
            </h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {related.map((def) => (
                <li key={def.id}>
                  <Link
                    href={`/tools/${def.id}`}
                    className="block rounded-lg border border-border bg-surface p-3 transition-colors hover:border-border-strong hover:bg-surface-secondary"
                  >
                    <span className="text-sm font-medium text-foreground">
                      {def.name}
                    </span>
                    <span className="mt-0.5 block text-xs text-foreground-muted">
                      {def.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {category ? (
              <p className="mt-3 text-xs">
                <Link
                  href={`/tools/category/${category.id}`}
                  className="text-foreground-subtle underline underline-offset-2 hover:text-foreground"
                >
                  See all {category.name} tools
                </Link>
              </p>
            ) : null}
          </nav>
        ) : null}
      </div>
    </section>
  );
}
