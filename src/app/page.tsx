import { Terminal, LayoutTemplate, Server, GitBranch, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Kbd } from "@/components/ui/kbd";
import { catalog } from "@/services/catalog";
import { formatScriptCta } from "@/lib/format";
import { HeroBackdrop } from "@/app/_components/hero-backdrop";
import { HowItWorks } from "@/app/_components/how-it-works";
import { ProofBand } from "@/app/_components/proof-band";
import { CommandTrigger } from "@/features/ai-assistant/components/command-trigger";
import { CategoryPreviewCard } from "@/features/categories/components/category-preview-card";

const CATEGORY_ICONS = {
  Terminal,
  LayoutTemplate,
  Server,
  GitBranch,
} as const;

export default async function HomePage() {
  const categories = await catalog.getCategories();
  const [featured, leadCategoryScripts, proofScript] = await Promise.all([
    catalog.getFeaturedScripts(),
    catalog.getScriptsByCategory(categories[0]?.id ?? ""),
    catalog.getScriptBySlug("env-file-generator"),
  ]);
  const proofScriptCategory = proofScript
    ? categories.find((category) => category.id === proofScript.categoryId)
    : null;

  return (
    <main className="relative w-full flex-1 overflow-hidden">
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 sm:py-24">
        {/* Hero — the ONLY section allowed to carry the skyline art.
            `relative overflow-hidden` is load-bearing: it's what hard-clips
            HeroBackdrop to this section's own box (see that component's
            doc comment), so the photo can never bleed into what follows. */}
        <section className="relative flex flex-col items-start gap-6 overflow-hidden">
          <HeroBackdrop />

          <Badge variant="link" className="gap-1.5">
            <Sparkles className="size-3.5" /> AI-matched, one shortcut at a time
          </Badge>

          <h1 className="relative max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            <span
              aria-hidden="true"
              className="absolute -inset-x-6 -inset-y-4 -z-10 rounded-[2rem]"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(11,15,43,0.55) 0%, rgba(11,15,43,0.38) 55%, rgba(11,15,43,0) 80%)",
              }}
            />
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
          <CommandTrigger />

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button variant="signal" size="lg">
              Browse all shortcuts
            </Button>
            <Button variant="outline" size="lg">
              See what&apos;s free
            </Button>
          </div>
        </section>

        {/* Horizon line — the hero/content boundary. A transition device,
            not a continuation of the sky: a thin gradient glow, then flat
            Ocean Night for every section below. Splits the original 96px
            hero-to-category gap in half (mt-12 + mt-12) so the line sits
            centered in the same gap, rather than adding to it. */}
        <div aria-hidden="true" className="relative mt-12 h-px w-full">
          <div
            className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(255,92,168,0.45) 20%, rgba(0,240,255,0.45) 80%, transparent)",
            }}
          />
          <div
            className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 blur-md"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(255,92,168,0.18) 20%, rgba(0,240,255,0.18) 80%, transparent)",
            }}
          />
        </div>

        {/* Category bento grid */}
        <section className="mt-12">
          <h2 className="font-display text-sm font-medium uppercase tracking-wider text-foreground-subtle">
            Browse by category
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, i) => {
              const Icon = CATEGORY_ICONS[category.icon as keyof typeof CATEGORY_ICONS] ?? Terminal;

              if (i === 0) {
                return (
                  <CategoryPreviewCard
                    key={category.id}
                    category={category}
                    icon={Icon}
                    scripts={leadCategoryScripts}
                  />
                );
              }

              return (
                <a
                  key={category.id}
                  href={`/categories/${category.slug}`}
                  className="glow-hover group rounded-xl border border-border bg-surface p-6 transition-colors hover:bg-surface-elevated"
                >
                  <Icon className="size-6 text-accent-link" />
                  <h3 className="mt-4 font-display text-lg font-medium">{category.name}</h3>
                  <p className="mt-1 text-sm text-foreground-muted">{category.description}</p>
                </a>
              );
            })}
          </div>
        </section>

        <HowItWorks />

        {proofScript && proofScriptCategory && (
          <ProofBand script={proofScript} categorySlug={proofScriptCategory.slug} />
        )}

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
