# @docsy/design

Docsy's design system: the brand tokens, the light theme (the default) and the
dark theme, and every UI component the Docsy apps use. The components started
as shadcn/ui (Base UI flavour) and are restyled for the Docsy brand: purple
primary, soft purple-tinted neutrals, semantic success / warning / info
colours, and quiet shadows.

## Install

The package ships TypeScript source (no build step), installed straight from
GitHub at a version tag:

```json
{
  "dependencies": {
    "@docsy/design": "github:docsy-org/docsy-design#v0.1.0"
  }
}
```

The app must also have these installed (peer dependencies): `react`,
`react-dom`, `@base-ui/react`, `lucide-react`, `next-themes`, `sonner`,
`cmdk`, `input-otp` and `tailwindcss` v4.

### Next.js

The components are `.tsx`, so Next.js has to compile them, and Tailwind has to
run on CSS:

```ts
// next.config.ts
const nextConfig: NextConfig = {
  transpilePackages: ["@docsy/design"],
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};
```

```css
/* the app's global stylesheet */
@import "tailwindcss";
@import "@docsy/design/styles.css";
```

The stylesheet tells Tailwind to read the components' class names
(`@source`), so nothing else is needed.

## Use it

```tsx
import { Button } from "@docsy/design/button";
import { Card, CardHeader, CardTitle } from "@docsy/design/card";
import { cn } from "@docsy/design/utils";
import { brand } from "@docsy/design/tokens"; // hex values for OG images, manifest
```

Wrap the app in `ThemeProvider` from `@docsy/design/theme`. It defaults to
light; people can pick dark or system with `ThemeToggle` or `ThemePicker`.

## Release a version

1. Change the components, then run `bun run typecheck`.
2. Bump `version` in `package.json` (0.1.0 → 0.1.1 for fixes, 0.2.0 for new
   components or breaking changes while below 1.0).
3. Commit, tag and push: `git tag v0.1.1 && git push origin master v0.1.1`.
4. In each app, change the tag in its dependency (`#v0.1.1`) and run
   `bun install`.

While working on both at once, an app can point at a local checkout instead:
`"@docsy/design": "../docsy-design"` (run `bun install` again after adding
files).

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
