# @docsy/design

Docsy's design system: the brand tokens, the light theme (the default) and the
dark theme, and every UI component the Docsy apps use. The components started
as shadcn/ui (Base UI flavour) and are restyled for the Docsy brand: purple
primary, soft purple-tinted neutrals, semantic success / warning / info
colours, and quiet shadows.

## Use it

It is a workspace package (see the root `package.json`). Components ship as
TypeScript source; Next.js compiles them.

```css
/* the app's global stylesheet */
@import "tailwindcss";
@import "@docsy/design/styles.css";
```

```tsx
import { Button } from "@docsy/design/button";
import { Card, CardHeader, CardTitle } from "@docsy/design/card";
import { cn } from "@docsy/design/utils";
import { brand } from "@docsy/design/tokens"; // hex values for OG images, manifest
```

Wrap the app in `ThemeProvider` from `@docsy/design/theme`. It defaults to
light; people can pick dark or system with `ThemeToggle` or `ThemePicker`.

## Tokens

| Token | Use |
| --- | --- |
| `primary` | The one main action on a surface. Brand purple. |
| `link` | Purple text on the page background (links, inline actions). Use it instead of `text-primary` for text: it keeps AA contrast in dark mode. |
| `accent` | Hover and focus in menus and lists, purple-tinted. |
| `success`, `warning`, `info`, `destructive` | Status. Use as text (`text-success`) or tint (`bg-success/10`). |
| `brand-50` … `brand-950`, `brand-accent` | Marketing surfaces and illustrations. |
| `chart-1` … `chart-5` | Data series, purple first. |

Utilities: `bg-grid` (faint grid for heroes), `text-brand-gradient`, `shadow-brand`, `no-scrollbar`.

## Variants added on top of shadcn

- Button: `soft`, `destructive-solid`, size `xl`.
- Badge: `soft`, `success`, `warning`, `info`.
- New: `Alert`, `Kbd`, `Logo` / `LogoMark`, `ThemeProvider` / `ThemeToggle` / `ThemePicker`.

## Adding a component

Run `bunx shadcn add <name>` here, move the file into `src/components/`, change
its imports to relative ones (`../lib/utils`, `./button`), and restyle it with
the tokens above. Then `bun run typecheck`.
