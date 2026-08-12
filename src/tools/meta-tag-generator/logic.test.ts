import { describe, expect, it } from "vitest";
import { generateMetaTags } from "./logic";

describe("meta-tag-generator", () => {
  it("emits title, description and OpenGraph", () => {
    const out = generateMetaTags({
      title: "Too Much Tools",
      description: "Local dev utilities",
      url: "https://toomuch.tools",
      image: "https://toomuch.tools/og.png",
    });
    expect(out).toContain("<title>Too Much Tools</title>");
    expect(out).toContain('<meta name="description" content="Local dev utilities" />');
    expect(out).toContain('<meta property="og:title" content="Too Much Tools" />');
    expect(out).toContain('<meta name="twitter:card" content="summary_large_image" />');
  });

  it("omits empty fields", () => {
    const out = generateMetaTags({ title: "Only Title" });
    expect(out).not.toContain("description");
    expect(out).not.toContain("og:image");
  });

  it("escapes HTML in values", () => {
    const out = generateMetaTags({ description: 'a "quote" & <tag>' });
    expect(out).toContain("a &quot;quote&quot; &amp; &lt;tag&gt;");
  });
});
