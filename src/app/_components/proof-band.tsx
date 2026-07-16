import Link from "next/link";
import { highlightCode } from "@/lib/highlight-code";
import type { Script } from "@/types";
import { RevealOnScroll } from "./reveal-on-scroll";

const FACTS = ["MIT-licensed previews", "Works with Node 18+", "No lock-in — it's your code"];

interface ProofBandProps {
  script: Script;
  categorySlug: string;
}

/** Proof band: one real, unblurred excerpt instead of manufactured social
 * proof (no download counts, no avatars, no testimonial cards — the code
 * itself is the pitch). */
export function ProofBand({ script, categorySlug }: ProofBandProps) {
  return (
    <section className="mt-24">
      <h2 className="font-display text-sm font-medium uppercase tracking-wider text-foreground-subtle">
        Real code, no mystery boxes
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_260px]">
        <RevealOnScroll className="overflow-hidden rounded-xl border border-border bg-surface">
          <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
            <span className="size-2.5 rounded-full bg-foreground-subtle/30" />
            <span className="size-2.5 rounded-full bg-foreground-subtle/30" />
            <span className="size-2.5 rounded-full bg-foreground-subtle/30" />
            <span className="ml-2 font-mono text-xs text-foreground-subtle">{script.slug}.ts</span>
          </div>
          <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-relaxed text-foreground-muted">
            <code>{highlightCode(script.previewCode ?? "")}</code>
          </pre>
        </RevealOnScroll>

        <RevealOnScroll delay={80} className="flex flex-col justify-center gap-3">
          {FACTS.map((fact) => (
            <p key={fact} className="font-mono text-sm text-foreground-muted">
              {fact}
            </p>
          ))}
          <Link
            href={`/categories/${categorySlug}?price=free`}
            className="mt-2 text-sm text-accent-link hover:underline"
          >
            Browse the free ones &rarr;
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}
