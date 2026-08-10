"use client";

import { useState } from "react";
import type { XmlNode } from "./logic";

/** Renders a parsed XML tree as collapsible nodes. */
export function XmlTree({ nodes }: { nodes: XmlNode[] }) {
  return (
    <ul className="font-mono text-sm leading-relaxed">
      {nodes.map((node, i) => (
        <TreeNode key={i} node={node} depth={0} />
      ))}
    </ul>
  );
}

function TreeNode({ node, depth }: { node: XmlNode; depth: number }) {
  const [open, setOpen] = useState(depth < 2);

  if (node.type === "text") {
    return (
      <li className="pl-4 text-foreground">
        <span className="text-foreground-subtle">“</span>
        {node.text}
        <span className="text-foreground-subtle">”</span>
      </li>
    );
  }

  const attrs = node.attributes;
  const children = node.children;
  // A single text child renders inline (<tag>value</tag>) — cleaner than nesting.
  const inlineText =
    children.length === 1 && children[0].type === "text"
      ? children[0].text
      : null;
  const hasNestedChildren = children.length > 0 && inlineText === null;

  return (
    <li>
      <div className="flex items-start gap-1">
        {hasNestedChildren ? (
          <button
            onClick={() => setOpen((o) => !o)}
            className="mt-0.5 w-4 shrink-0 select-none text-foreground-subtle hover:text-foreground"
            aria-label={open ? "Collapse" : "Expand"}
          >
            {open ? "▾" : "▸"}
          </button>
        ) : (
          <span className="w-4 shrink-0" />
        )}

        <span className="min-w-0">
          <span className="text-foreground-subtle">&lt;</span>
          <span className="text-accent">{node.name}</span>
          {attrs.map((a) => (
            <span key={a.name}>
              {" "}
              <span className="text-foreground-muted">{a.name}</span>
              <span className="text-foreground-subtle">=</span>
              <span className="text-foreground">&quot;{a.value}&quot;</span>
            </span>
          ))}
          {inlineText !== null ? (
            <>
              <span className="text-foreground-subtle">&gt;</span>
              <span className="text-foreground">{inlineText}</span>
              <span className="text-foreground-subtle">&lt;/</span>
              <span className="text-accent">{node.name}</span>
              <span className="text-foreground-subtle">&gt;</span>
            </>
          ) : children.length === 0 ? (
            <span className="text-foreground-subtle"> /&gt;</span>
          ) : (
            <span className="text-foreground-subtle">&gt;</span>
          )}
        </span>
      </div>

      {hasNestedChildren && open && (
        <ul className="border-l border-border/60 pl-3">
          {children.map((c, i) => (
            <TreeNode key={i} node={c} depth={depth + 1} />
          ))}
          <li className="pl-4 text-foreground-subtle">
            &lt;/{node.name}&gt;
          </li>
        </ul>
      )}
    </li>
  );
}
