# Design Brief — "Vice City" Theme

This is the visual identity for the DevShortcuts marketplace. It is already
wired up in `src/app/globals.css` and demonstrated in `src/app/page.tsx`.
Read this before styling any new page or component — the goal is one
consistent system, not per-page improvisation.

> This theme replaced the original "Command Palette" theme via a Claude
> Design handoff (`DevShortcuts Vice City Retheme-handoff.zip`), applied as
> an app-wide token swap — every page and component picks up the new
> palette automatically because they read CSS variables, never hardcoded
> hex. Everything below reflects the current, canonical system.

## Why this direction

The product's entire pitch is "the shortcut developers wish they had."
The interface should look like that claim, not just describe it. So the
signature motif is literal: shortcuts are rendered as physical **keycaps**
(the `.kbd` class / `<Kbd>` component), and the primary way to reach the AI
assistant is a **command palette** (⌘K), not a chatbot bubble bolted onto
the corner. On top of that structure, "Vice City" leans into a Miami-dusk
retrowave palette — deep navy, neon pink/cyan/purple/peach — as the
product's visual signature instead of a generic dark-mode dev-tool look.

## Color tokens

All defined as CSS variables in `globals.css` and exposed as Tailwind
utilities (`bg-background`, `text-foreground-muted`, `border-accent-signal`, etc).

| Token | Hex | Role |
|---|---|---|
| `--background` | `#0b0f2b` | Page background ("Ocean Night"). Deep navy, never pure `#000`. |
| `--surface` | `#131a3f` | Cards, panels — one step up from background. |
| `--surface-elevated` | `#1b2454` | Hover states, the command palette, popovers — elevation via lightness, not shadows. |
| `--border` | `rgba(0,240,255,0.14)` | Default hairline borders — a faint cyan tint, not flat gray. |
| `--border-strong` | `rgba(0,240,255,0.32)` | Emphasized borders (keycaps, focused inputs, outline buttons). |
| `--foreground` | `#f4f5fc` | Primary text. Off-white, not pure white. |
| `--foreground-muted` | `#9da3c9` | Secondary text, descriptions. |
| `--foreground-subtle` | `#6c7299` | Eyebrows, section labels, timestamps. |
| `--accent-signal` | `#ff5ca8` (Sunset Pink) | **One job**: primary CTAs, the "buy it" color. |
| `--accent-link` | `#00f0ff` (Vice Cyan) | **One job**: the AI assistant, interactive/nav states, focus rings, default borders. |
| `--accent-glow` | `#bc6cff` (Neon Purple) | **One job**: decorative hover-glow accent on discovery surfaces (see `.glow-hover`) and the headline underline glow. Never used for text or buttons. |
| `--accent-peach` | `#ffb86b` (Miami Peach) | **One job**: the "time saved" badge, and only that badge. |
| `--success` / `--danger` | `#4ade80` / `#f87171` | Real status only (form validation, toasts) — never used as a brand/decorative color. |

Four accents now, not two — but the rule is unchanged: **each accent has
exactly one job.** If you're reaching for a color and unsure which,
it's probably neutral (`foreground-muted`/`border`), not a new accent.

## Typography

| Role | Typeface | Tailwind class |
|---|---|---|
| Display / headings | Space Grotesk (500/600/700) | `font-display` |
| Body | Inter (400/500/600) | `font-sans` (default) |
| Code, CLI snippets, keycaps | JetBrains Mono (400/500) | `font-mono` |

Fonts are self-hosted via `@fontsource/*` packages (imported in
`globals.css`), not Google Fonts CDN — this keeps builds reliable in
network-restricted environments (CI, sandboxes) and avoids a render-blocking
external request in production. (The Claude Design handoff's HTML prototype
loaded fonts from Google Fonts CDN for browser preview purposes only —
that's prototype tooling, not a decision to carry into production.)

## Layout

- **Bento-grid** category browsing on the homepage (one lead tile, three
  supporting tiles) rather than a uniform card grid — reflects that
  Automation/CLI is the actual differentiator, so it gets more visual weight.
- **Elevation, not shadows**, for hierarchy: raised elements get a lighter
  background (`surface` → `surface-elevated`), not a `box-shadow`. Shadows
  read as muddy smears on dark backgrounds.
- **Neon glow is a separate, deliberate exception to "no shadows"** — it's
  a colored, blurred `box-shadow` used only as a hover accent on discovery
  surfaces (category tiles), never for elevation/hierarchy. See `.glow-hover`
  in `globals.css`. Don't reach for it on ordinary cards (`ScriptCard`,
  `PurchasePanel`) — it marks "this is the primary way to browse," not
  "this is clickable" in general.
- Script detail pages: two-column layout, sticky purchase panel on the
  right (standard, proven pattern for this category of product — don't
  reinvent it), code preview on the left styled like terminal chrome.
- The homepage hero sits in front of a Vice City skyline image
  (`public/viceCityBg.jpg`, via `src/app/_components/hero-backdrop.tsx`) —
  hero-only, purely decorative (`aria-hidden`), fading into `--background`
  by the bottom of the hero section. Don't extend this artwork to other
  pages; it's a homepage-specific signature moment, not a recurring motif.

## Signature component: `<Kbd>`

`src/components/ui/kbd.tsx`. Used for:
- The ⌘K command-palette trigger on every page.
- CLI install commands on script cards/detail pages.
- Category/filter chips (rendered as if they were keyboard shortcuts;
  active/selected state is the `.kbd-active` class, not a second chip style).

Do not introduce a second "chip" style — if something needs a pill/tag
that isn't literally a shortcut, use `<Badge>` instead
(`src/components/ui/badge.tsx`), which is visually distinct on purpose.
`<Badge>` variants: `neutral` (default), `signal` (pink, buy-adjacent
emphasis), `link` (cyan, AI/interactive), `peach` (time-saved badge only).

## Working rules for new pages/components

1. Reuse tokens (`bg-surface`, `text-foreground-muted`, ...) — never hardcode
   a hex value in a component. (Exception: one-off decorative artwork with
   no themed role, like the palm-silhouette shapes in `hero-backdrop.tsx`,
   which are deliberately always near-black regardless of theme.)
2. Reuse `<Button>`, `<Badge>`, `<Kbd>` — extend variants in the component
   file itself if a new one is genuinely needed, don't one-off a style inline.
3. One accent per element, one job per accent. `accent-signal` = buy/primary.
   `accent-link` = AI/interactive/borders. `accent-glow` = hover-glow decoration
   only. `accent-peach` = time-saved badge only. If you're unsure, it's
   probably neutral (`foreground-muted`/`border`).
4. Respect `prefers-reduced-motion`; keep motion purposeful (one entrance
   animation per section, not per element).
5. Build mobile-first; the bento grid collapses to a single column below `sm`.
