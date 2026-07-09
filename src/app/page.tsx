import { Terminal, LayoutTemplate, Server, GitBranch, Sparkles, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Kbd } from "@/components/ui/kbd";
import { catalog } from "@/services/catalog";
import { formatScriptCta } from "@/lib/format";
import { HeroBackdrop } from "@/app/_components/hero-backdrop";

const CATEGORY_ICONS = {
  Terminal,
  LayoutTemplate,
  Server,
  GitBranch,
} as const;

export default async function HomePage() {
  const [categories, featured] = await Promise.all([
    catalog.getCategories(),
    catalog.getFeaturedScripts(),
  ]);

  return (
    <main className="relative w-full flex-1 overflow-hidden">
      <HeroBackdrop />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 sm:py-24">
        {/* Hero */}
        <section className="flex flex-col items-start gap-6">
          <Badge variant="link" className="gap-1.5">
            <Sparkles className="size-3.5" /> AI-matched, one shortcut at a time
          </Badge>

          <h1 className="max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            Stop rebuilding the{" "}
            <span className="relative inline-block">
              same day of setup.
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-1.5 h-2.5 rounded-md bg-accent-glow/55 blur-[10px]"
              />
            </span>
          </h1>

          <p className="max-w-xl text-lg text-foreground-muted">
            Describe what you&apos;re trying to automate. We&apos;ll find the exact script,
            boilerplate, or CLI shortcut for it — free ones included.
          </p>

          {/* Command palette trigger — the product's signature element */}
          <button
            className="group flex w-full max-w-xl items-center gap-3 rounded-lg border border-border-strong bg-surface px-4 py-3 text-left text-foreground-muted transition-colors hover:border-accent-link/50 hover:bg-surface-elevated"
            aria-label="Open command palette"
          >
            <Search className="size-4 shrink-0" />
            <span className="flex-1 text-sm">
              Try &ldquo;set up multiple Next.js repos with shared auth&rdquo;
            </span>
            <Kbd>&#8984; K</Kbd>
          </button>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button variant="signal" size="lg">
              Browse all shortcuts
            </Button>
            <Button variant="outline" size="lg">
              See what&apos;s free
            </Button>
          </div>
        </section>

        {/* Category bento grid */}
        <section className="mt-24">
          <h2 className="font-display text-sm font-medium uppercase tracking-wider text-foreground-subtle">
            Browse by category
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, i) => {
              const Icon = CATEGORY_ICONS[category.icon as keyof typeof CATEGORY_ICONS] ?? Terminal;
              const isLead = i === 0;
              return (
                <a
                  key={category.id}
                  href={`/categories/${category.slug}`}
                  className={`glow-hover group rounded-xl border border-border bg-surface p-6 transition-colors hover:bg-surface-elevated ${
                    isLead ? "sm:col-span-2 sm:row-span-2" : ""
                  }`}
                >
                  <Icon className="size-6 text-accent-link" />
                  <h3 className="mt-4 font-display text-lg font-medium">{category.name}</h3>
                  <p className="mt-1 text-sm text-foreground-muted">{category.description}</p>
                </a>
              );
            })}
          </div>
        </section>

        {/* Featured script */}
        {featured.length > 0 && (
          <section className="mt-24">
            <h2 className="font-display text-sm font-medium uppercase tracking-wider text-foreground-subtle">
              Featured shortcut
            </h2>
            {featured.map((script) => (
              <div key={script.id} className="mt-4 rounded-xl border border-border bg-surface p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="peach">{script.timeSavedLabel}</Badge>
                  {script.compatibility.map((tag) => (
                    <Badge key={tag} variant="neutral">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold">{script.name}</h3>
                <p className="mt-2 max-w-2xl text-foreground-muted">{script.tagline}</p>
                {script.cliCommand && <Kbd className="mt-4 inline-block">{script.cliCommand}</Kbd>}
                <div className="mt-6 flex items-center gap-4">
                  <Button variant="signal">{formatScriptCta(script)}</Button>
                  <Button variant="ghost">View details</Button>
                </div>
              </div>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
