import { ImageResponse } from "next/og";
import { getDefinition, getToolIds } from "@/lib/registry";
import { getCategory } from "@/lib/tool-sdk";
import { SITE } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Too Much Tools";

export function generateStaticParams() {
  return getToolIds().map((toolId) => ({ toolId }));
}

export default async function OgImage({
  params,
}: {
  params: Promise<{ toolId: string }>;
}) {
  const { toolId } = await params;
  const def = getDefinition(toolId);
  const category = def ? getCategory(def.category) : undefined;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0c0d10",
          color: "#e8eaed",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              border: "2px solid #4493f8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#4493f8",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            T
          </div>
          <div style={{ fontSize: 28, color: "#9aa0ab" }}>{SITE.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {category ? (
            <div style={{ fontSize: 26, color: "#4493f8" }}>{category.name}</div>
          ) : null}
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>
            {def?.name ?? "Developer tools"}
          </div>
          <div style={{ fontSize: 32, color: "#9aa0ab", maxWidth: 900 }}>
            {def?.description ?? SITE.tagline}
          </div>
        </div>

        <div style={{ fontSize: 26, color: "#6b7280" }}>
          Runs locally · your data never leaves your browser
        </div>
      </div>
    ),
    size,
  );
}
