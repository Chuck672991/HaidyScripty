import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { formatScriptPrice, getPriceColorClass } from "@/lib/format";
import { COMPLEXITY_LABELS } from "@/features/scripts/lib/labels";
import type { Script } from "@/types";

export function ScriptCard({ script }: { script: Script }) {
  return (
    <Link
      href={`/scripts/${script.slug}`}
      className="group flex flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-border-strong hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-link focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="peach">{script.timeSavedLabel}</Badge>
        <Badge variant="neutral">{COMPLEXITY_LABELS[script.complexity]}</Badge>
      </div>

      <h3 className="mt-4 font-display text-lg font-medium">{script.name}</h3>
      <p className="mt-2 flex-1 text-sm text-foreground-muted">{script.tagline}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {script.compatibility.map((tag) => (
          <Badge key={tag} variant="neutral" className="font-mono text-[11px]">
            {tag}
          </Badge>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
        <span className={`font-display text-sm font-semibold ${getPriceColorClass(script)}`}>
          {formatScriptPrice(script)}
        </span>
        <span className="text-sm text-accent-link">View details &rarr;</span>
      </div>
    </Link>
  );
}
