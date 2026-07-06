# DevShortcuts

A marketplace for developer shortcut scripts and boilerplates — browse by
category, get an AI-matched recommendation, buy or download for free.

## Stack

- **Next.js 16** (App Router, TypeScript, `src/` directory)
- **Tailwind CSS v4** (CSS-first config, tokens in `src/app/globals.css`)
- **class-variance-authority** + **tailwind-merge** for component variants
- **lucide-react** for icons
- Self-hosted fonts via `@fontsource/*` (Space Grotesk, Inter, JetBrains Mono)

See `docs/DESIGN.md` for the full visual design brief and `CLAUDE.md` for
the project goal, architecture rules, and roadmap this was built from.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
src/
  app/                  Routes only — thin pages that compose features
  components/ui/        Design-system primitives (Button, Badge, Kbd, ...)
  components/layout/    Header, footer, command palette shell
  features/<name>/      One folder per business domain (scripts, categories,
                         ai-assistant, checkout, auth) — each owns its own
                         components, hooks, and logic
  services/              Data-access layer behind interfaces (repository
                         pattern) — UI never talks to a data source directly
  config/                Seed/static data, site metadata
  types/                 Shared domain types (Script, Category, ...)
  lib/                   Small framework-agnostic helpers (cn(), etc.)
  hooks/                 Shared React hooks
```

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
