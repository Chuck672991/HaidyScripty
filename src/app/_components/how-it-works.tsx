import { Check, Sparkles, TextCursorInput } from "lucide-react";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";
import { RevealOnScroll } from "./reveal-on-scroll";

const STEPS = [
  {
    number: "01",
    title: "Describe",
    description: "Tell us the task in plain English.",
    icon: TextCursorInput,
    iconClassName: "text-foreground",
  },
  {
    number: "02",
    title: "Match",
    description: "We point you at the exact script.",
    icon: Sparkles,
    iconClassName: "text-accent-link",
  },
  {
    number: "03",
    title: "Ship",
    description: "Install with one command and move on.",
    icon: Check,
    iconClassName: "text-foreground",
  },
] as const;

/** Supporting section, not a hero — quiet header matching "BROWSE BY
 * CATEGORY", three keycap-styled steps connected by a gradient line
 * that reorients from horizontal (desktop row) to vertical (mobile
 * stack) along with the layout itself. */
export function HowItWorks() {
  return (
    <section className="mt-24">
      <h2 className="font-display text-sm font-medium uppercase tracking-wider text-foreground-subtle">
        How it works
      </h2>

      <div className="relative mt-8 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
        <div
          aria-hidden="true"
          className="absolute inset-x-[16.5%] top-6 hidden h-px sm:block"
          style={{
            background: "linear-gradient(to right, rgba(255,92,168,0.35), rgba(0,240,255,0.35))",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-[6%] left-6 block w-px sm:hidden"
          style={{
            background: "linear-gradient(to bottom, rgba(255,92,168,0.35), rgba(0,240,255,0.35))",
          }}
        />

        {STEPS.map((step, i) => (
          <RevealOnScroll
            key={step.number}
            delay={i * 80}
            className="relative flex items-start gap-4 sm:flex-col sm:items-center sm:text-center"
          >
            <Kbd className="flex size-12 shrink-0 items-center justify-center bg-surface">
              <step.icon className={cn("size-5", step.iconClassName)} />
            </Kbd>
            <div className="sm:mt-2">
              <p className="font-mono text-xs text-foreground-subtle">{step.number}</p>
              <h3 className="mt-1 font-display text-base font-medium">{step.title}</h3>
              <p className="mt-1 text-sm text-foreground-muted">{step.description}</p>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
