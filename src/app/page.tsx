import { SITE } from "@/lib/site";
import { getAllDefinitions } from "@/lib/registry";
import { HomeBrowser } from "@/components/home/HomeBrowser";

export default function HomePage() {
  const count = getAllDefinitions().length;

  return (
    <div>
      <div className="mb-8 border-b border-border pb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          {SITE.name}
        </h1>
        <p className="mt-1 text-sm text-foreground-muted">
          {SITE.tagline} {count} tools, running locally in your browser — your
          data never leaves your device.
        </p>
      </div>
      <HomeBrowser />
    </div>
  );
}
