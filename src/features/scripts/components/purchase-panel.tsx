import { Badge } from "@/components/ui/badge";
import { Kbd } from "@/components/ui/kbd";
import { PurchaseButton } from "@/features/checkout/components/purchase-button";
import { formatScriptPrice, getPriceColorClass } from "@/lib/format";
import type { Script } from "@/types";

export function PurchasePanel({ script }: { script: Script }) {
  return (
    <div className="h-fit rounded-xl border border-border bg-surface p-6 lg:sticky lg:top-8">
      <Badge variant="peach">{script.timeSavedLabel}</Badge>

      <p className={`mt-4 font-display text-3xl font-semibold ${getPriceColorClass(script)}`}>
        {formatScriptPrice(script)}
      </p>

      <div className="mt-6">
        <PurchaseButton script={script} />
      </div>

      <p className="mt-3 text-center text-xs text-foreground-subtle">
        {script.pricingModel === "free"
          ? "Free — no card required."
          : "One-time purchase. Find it again anytime from your dashboard."}
      </p>

      {script.cliCommand && (
        <div className="mt-6 border-t border-border pt-6">
          <p className="text-xs font-medium uppercase tracking-wider text-foreground-subtle">Install</p>
          <Kbd className="mt-2 block w-fit">{script.cliCommand}</Kbd>
        </div>
      )}

      <div className="mt-6 border-t border-border pt-6">
        <p className="text-xs font-medium uppercase tracking-wider text-foreground-subtle">
          Compatibility
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {script.compatibility.map((tag) => (
            <Badge key={tag} variant="neutral" className="font-mono text-[11px]">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
