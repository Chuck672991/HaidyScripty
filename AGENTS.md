@AGENTS.md

# DevShortcuts — Project Brief for Claude Code

Read this whole file before writing code. It is the persistent memory for
this project: the goal, what already exists, the rules to follow, and the
order to build things in. Re-read `docs/DESIGN.md` before styling anything.

## GOAL

Build **DevShortcuts**: a single-vendor marketplace where developers browse
categories, get an AI-matched recommendation for the exact script or
boilerplate they need, and buy it (or download it free) in one flow.

**Definition of done for the MVP:**
- [ ] A visitor can land on the homepage, understand the product in one
      screen, and either browse by category or use the AI search.
- [ ] A visitor can open a category, filter/sort scripts, open a script's
      detail page, and see a real preview + price.
- [ ] A signed-in user can buy a paid script or download a free one, and
      find it again later in their dashboard.
- [ ] An AI assistant (chat or command palette) can take a plain-language
      description of a task and point to the matching script.
- [ ] The whole thing is fast, accessible, mobile-responsive, and reads as
      a considered product — not a generated template — because this is
      meant to be shown publicly (Product Hunt, r/webdev, Twitter/X) and
      it needs to hold up under a developer audience's scrutiny.

**Explicitly out of scope for the MVP** (documented so scope doesn't creep —
build these later, in this order of likely priority, only after MVP ships):
multi-vendor/seller accounts, subscriptions, vector-search semantic
matching, bundle deals, a community "vote for next script" board, seller
dashboards, review moderation tooling.

## What already exists — don't redo this

- Next.js 16 (App Router), TypeScript (strict), Tailwind CSS v4, ESLint —
  scaffolded and verified (`npm run build`, `npm run lint`, `tsc --noEmit`
  all pass clean).
- Design tokens + self-hosted fonts wired up in `src/app/globals.css`.
  Full rationale in `docs/DESIGN.md` — **read that file before styling
  anything new.**
- Base design-system primitives: `src/components/ui/button.tsx`,
  `badge.tsx`, `kbd.tsx` (the signature keycap component).
- Domain types: `src/types/index.ts` (`Script`, `Category`, `Review`, ...).
- A repository-pattern service layer: `src/services/catalog.service.ts`
  defines the `CatalogService` interface; `StaticCatalogService` is the
  MVP implementation backed by placeholder data in
  `src/config/catalog-data.ts`; `src/services/catalog.ts` is the
  composition root that wires the two together.
- A homepage (`src/app/page.tsx`) proving the design system end-to-end:
  hero, ⌘K command-palette trigger, category bento grid, featured script
  card — all pulling from `catalog`, none of it hardcoded.
- Feature folders scaffolded (empty, ready to fill):
  `src/features/{scripts,categories,ai-assistant,checkout,auth}/`.

Run `npm install && npm run dev` and open the homepage before doing
anything else, so you're building on top of what's there instead of
re-deriving it.

## Engineering principles — non-negotiable

This product is going to be judged by the exact audience that can tell
when these are ignored. Follow them precisely, not just in spirit:

- **Single Responsibility** — a route file (`app/**/page.tsx`) only
  composes; it does not fetch-and-transform-and-render inline. Push data
  access into `services/`, presentation into `components/` or
  `features/*/components/`, and business rules into plain functions in
  `lib/` or the relevant `features/*` folder.
- **Open/Closed** — new script categories, pricing models, or complexity
  levels should be addable by extending the `Script`/`Category` types and
  data, not by adding `if` branches scattered across components. Prefer
  lookup tables/maps (see `CATEGORY_ICONS` in `page.tsx`) over branching.
- **Liskov / interface honesty** — anything implementing `CatalogService`
  (or any future `AuthService`, `PaymentService`) must fully satisfy the
  interface's contract with no surprise behavior. If a new data source
  can't cleanly implement an existing interface, the interface needs to
  change deliberately — don't bend the implementation around it silently.
- **Interface Segregation** — don't grow `CatalogService` into a god
  interface. If auth or payments need their own data access, give them
  their own service interface in `services/`, not new methods bolted onto
  `CatalogService`.
- **Dependency Inversion** — components and pages depend on the
  `CatalogService` interface (imported as `catalog` from
  `services/catalog.ts`), never on `catalog-data.ts` or a database client
  directly. This is what lets the data source move to a real database
  later by editing one file.
- **DRY** — one Button, one Badge, one Kbd. Before writing a new visual
  pattern, check `src/components/ui/` and `docs/DESIGN.md` first. Shared
  logic (formatting a price, computing "time saved" copy, etc.) goes in
  `src/lib/`, imported everywhere it's needed — never copy-pasted between
  a category page and a detail page.
- **TypeScript strictness** — no `any`, no non-null assertions to silence
  the compiler. If a type doesn't fit, fix the type in `src/types/`.
- **Accessibility is not optional** — visible keyboard focus (the button
  primitives already set this up — don't override it away), semantic HTML,
  alt text, and color contrast that holds up in the dark theme.
- **One page/feature per prompt.** Don't ask for or generate "the whole
  UI" in one pass — build one route or one feature at a time, review it,
  then move to the next. This keeps quality high and diffs reviewable.

## Design system

Full brief: `docs/DESIGN.md`. Summary: dark-first ("Vice City" theme — a
Miami-dusk retrowave palette, applied app-wide via a Claude Design handoff),
navy surfaces with elevation instead of shadows (plus a deliberate neon-glow
hover exception on discovery surfaces, see `.glow-hover`), four accents with
exactly one job each (`accent-signal` = buy/primary pink, `accent-link` =
AI/interactive cyan, `accent-glow` = decorative hover-glow purple,
`accent-peach` = time-saved badge only), Space Grotesk for display type,
Inter for body, JetBrains Mono for anything shortcut/code-shaped. The
signature motif — shortcuts rendered as physical keycaps (`<Kbd>`), and a
⌘K command palette as the primary way to reach search/AI — should show up
consistently, not just on the homepage.

`npx shadcn@latest init` was **not** run in the environment this scaffold
was built in (no external network access there). If you want additional
shadcn/ui components beyond the primitives already built, run
`npx shadcn@latest add <component>` yourself and then restyle the output
to match the tokens in `globals.css` — don't let its default theme
overwrite ours.

## Build order (do these in sequence)

1. **Category / Browse page** (`/categories/[slug]`) — sidebar filters
   (language, framework, price, complexity), script card grid pulling from
   `catalog.getScriptsByCategory()`.
2. **Script Detail page** (`/scripts/[slug]`) — description, time-saved
   badge, compatibility tags, code preview (blurred for paid scripts until
   purchase logic exists), reviews section, buy/download button, related
   scripts. Use placeholder purchase behavior for now (no real Stripe yet).
3. **AI Assistant** — start as a command-palette (⌘K) overlay: user types a
   plain-language task, the assistant matches it against `catalog` data and
   deep-links to the right script. Wire it to a real model call via a
   Next.js Route Handler once the UI shell is in place; keep the matching
   logic behind a `services/ai-assistant.service.ts` interface so the
   matching strategy (keyword match now, embeddings later) can change
   without touching the UI.
4. **Auth pages** — GitHub OAuth as the primary method, email as fallback.
   Keep behind an `AuthService` interface from the start.
5. **Dashboard** — "My purchases," free-scripts library, account settings.
6. **Free-download email-capture flow.**
7. **Payments — Stripe integration.** Deliberately last. Wire it behind a
   `PaymentService` interface in `services/`, add a `/api/checkout` route
   handler and a webhook route for fulfillment, then connect the buy
   buttons already built in step 2. Do not introduce Stripe types or SDK
   calls anywhere before this step.

## Nice-to-have backlog (post-MVP, don't build yet)

"Time saved" badges and version-compatibility tags are already in the data
model and homepage — keep using them everywhere a script is shown. Once
MVP ships, revisit: one-click CLI install (`npx devshortcuts add <slug>`),
changelog/update notifications for paid scripts, a community
requests/voting board, bundle deals, GitHub-login-only social proof
(stars/installs count).
