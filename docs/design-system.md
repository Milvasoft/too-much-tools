# Design System

The product should feel like a serious developer utility, not a marketing site.
Visual hierarchy comes from typography, spacing, borders, elevation and **one**
accent color — not from many decorative colors.

## Design constraints

- **No purple** as a primary or secondary color.
- **No gradients**, glassmorphism, glowing elements, or heavy shadows.
- Neutral palette: black / near-black / white / gray with subtle borders.
- **One** accent color used consistently. The UI should still look good with the
  accent removed.
- Compact, information-dense, keyboard-friendly.

Syntax highlighting may naturally contain multiple colors; the **product UI**
stays restrained.

## Theme tokens

All colors are semantic CSS variables defined in
[`src/app/globals.css`](../src/app/globals.css), for both light and dark themes
(neither is "patched in" after the fact):

```
--background          --foreground
--surface             --foreground-muted
--surface-secondary   --foreground-subtle
--surface-elevated    --border
--accent              --border-strong
--accent-hover        --success
--accent-foreground   --danger
--accent-muted        --warning
```

These are mapped to Tailwind utilities via `@theme inline`, so you write
`bg-surface`, `text-foreground`, `border-border`, `text-accent`, etc.

### Do

```tsx
<div className="bg-surface text-foreground border-border" />
```

### Don't

```tsx
<div style={{ background: "#111", color: "#fff", border: "1px solid #343434" }} />
```

Never hardcode hex values in components when a semantic token exists. Tool-specific
UI must reuse the shared theme — no tool defines its own palette.

## Theming mechanics

- `ThemeProvider` applies the resolved theme to `<html data-theme>` and reacts to
  system changes when the preference is `system`.
- A tiny inline `themeScript` runs before hydration to set the theme on first
  paint (no flash). It reads the same storage key the preference store uses.
- `ThemeToggle` cycles light → dark → system.

Theme is a **preference**, stored locally. See
[State & Preferences](./state-management.md).

## Shared components

Reuse these instead of building bespoke UI:

| Component        | Purpose                                             |
| ---------------- | --------------------------------------------------- |
| `ToolEditor`     | CodeMirror 6 editor: syntax highlighting (`language` prop), line numbers, folding, search. |
| `ConverterLayout`| Two-column input/output (collapses on mobile).      |
| `Button`         | `primary` / `secondary` / `ghost`, `sm` / `md`.     |
| `CopyButton`     | Clipboard copy with "Copied" feedback.              |
| `FavoriteButton` | Star / unstar a tool.                               |
| `ExecutionBadge` | Privacy indicator from `execution` metadata.        |
| `SendToMenu`     | Send-To dropdown.                                   |
| `ToolHeader`     | Title, description, badges, breadcrumbs.            |
| `ToolCard`       | Homepage/search card.                               |

Don't create an abstraction that has only one trivial use. Do reuse the ones
above so tools stay visually consistent.

## Accessibility

- Keyboard navigation everywhere (the command palette is fully keyboard-driven).
- Real labels (`aria-label`), focus-visible outlines, semantic HTML.
- Sufficient contrast in both themes.

Usability wins over decoration.
