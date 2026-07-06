# Design Brief — "Command Palette" Theme

This is the visual identity for the DevShortcuts marketplace. It is already
wired up in `src/app/globals.css` and demonstrated in `src/app/page.tsx`.
Read this before styling any new page or component — the goal is one
consistent system, not per-page improvisation.

## Why this direction

The product's entire pitch is "the shortcut developers wish they had."
The interface should look like that claim, not just describe it. So the
signature motif is literal: shortcuts are rendered as physical **keycaps**
(the `.kbd` class / `<Kbd>` component), and the primary way to reach the AI
assistant is a **command palette** (⌘K), not a chatbot bubble bolted onto
the corner. Every dev tool in the research (Linear, Raycast, Vercel,
shadcn/ui) converges on dark-first, monospace-accented UI for exactly this
audience — so we lean into that expectation instead of fighting it, and
differentiate through the keycap/command-palette motif rather than through
a generic "unique" color scheme.

Two explicit non-goals, because AI-generated design tends to default here:
- **Not** warm-cream-and-terracotta (that reads as a generic "friendly SaaS" template).
- **Not** near-black with a single acid-green or vermilion accent (the other AI-default look).
  We use near-black, but with a considered *two*-accent system below.

## Color tokens

All defined as CSS variables in `globals.css` and exposed as Tailwind
utilities (`bg-background`, `text-foreground-muted`, `border-accent-signal`, etc).

| Token | Hex | Role |
|---|---|---|
| `--background` | `#111113` | Page background. Never pure `#000` — off-black reduces edge harshness. |
| `--surface` | `#17181b` | Cards, panels — one step up from background. |
| `--surface-elevated` | `#1e1f23` | Hover states, the command palette, popovers — elevation via lightness, not shadows. |
| `--border` | `#2a2b2f` | Default hairline borders. |
| `--border-strong` | `#38393f` | Emphasized borders (keycaps, focused inputs). |
| `--foreground` | `#ededf0` | Primary text. Off-white, not pure white. |
| `--foreground-muted` | `#9a9aa2` | Secondary text, descriptions. |
| `--foreground-subtle` | `#6b6c74` | Eyebrows, section labels, timestamps. |
| `--accent-signal` | `#f4b740` | **One job**: primary CTAs, price, the "time saved" badge. This is the "buy it" color. |
| `--accent-link` | `#7c7cf8` | **One job**: the AI assistant, interactive/nav states, focus rings. Never used for price or CTAs — if both accents show up on one element, something is wrong. |
| `--success` / `--danger` | `#4ade80` / `#f87171` | Real status only (form validation, toasts) — never used as a brand/decorative color. |

## Typography

| Role | Typeface | Tailwind class |
|---|---|---|
| Display / headings | Space Grotesk (500/600/700) | `font-display` |
| Body | Inter (400/500/600) | `font-sans` (default) |
| Code, CLI snippets, keycaps | JetBrains Mono (400/500) | `font-mono` |

Fonts are self-hosted via `@fontsource/*` packages (imported in
`globals.css`), not Google Fonts CDN — this keeps builds reliable in
network-restricted environments (CI, sandboxes) and avoids a render-blocking
external request in production.

## Layout

- **Bento-grid** category browsing on the homepage (one lead tile, three
  supporting tiles) rather than a uniform card grid — reflects that
  Automation/CLI is the actual differentiator, so it gets more visual weight.
- **Elevation, not shadows**, for hierarchy: raised elements get a lighter
  background (`surface` → `surface-elevated`), not a `box-shadow`. Shadows
  read as muddy smears on dark backgrounds.
- Script detail pages: two-column layout, sticky purchase panel on the
  right (standard, proven pattern for this category of product — don't
  reinvent it), code preview on the left styled like terminal chrome.

## Signature component: `<Kbd>`

`src/components/ui/kbd.tsx`. Used for:
- The ⌘K command-palette trigger on every page.
- CLI install commands on script cards/detail pages.
- Category/filter chips (rendered as if they were keyboard shortcuts).

Do not introduce a second "chip" style — if something needs a pill/tag
that isn't literally a shortcut, use `<Badge>` instead
(`src/components/ui/badge.tsx`), which is visually distinct on purpose.

## Working rules for new pages/components

1. Reuse tokens (`bg-surface`, `text-foreground-muted`, ...) — never hardcode
   a hex value in a component.
2. Reuse `<Button>`, `<Badge>`, `<Kbd>` — extend variants in the component
   file itself if a new one is genuinely needed, don't one-off a style inline.
3. One accent per element. `accent-signal` = buy/primary. `accent-link` =
   AI/interactive. If you're unsure which, it's probably neutral (`foreground-muted`/`border`).
4. Respect `prefers-reduced-motion`; keep motion purposeful (one entrance
   animation per section, not per element).
5. Build mobile-first; the bento grid collapses to a single column below `sm`.
