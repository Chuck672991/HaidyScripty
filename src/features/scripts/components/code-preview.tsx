import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Script } from "@/types";

export function CodePreview({ script }: { script: Script }) {
  const isLocked = script.pricingModel !== "free";

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
        <span className="size-2.5 rounded-full bg-foreground-subtle/30" />
        <span className="size-2.5 rounded-full bg-foreground-subtle/30" />
        <span className="size-2.5 rounded-full bg-foreground-subtle/30" />
        <span className="ml-2 font-mono text-xs text-foreground-subtle">{script.slug}.ts</span>
      </div>

      <div className="relative">
        <pre
          className={cn(
            "overflow-x-auto p-6 font-mono text-[13px] leading-relaxed text-foreground-muted",
            isLocked && "pointer-events-none select-none blur-sm",
          )}
        >
          <code>{script.previewCode ?? "// Preview not available for this script yet."}</code>
        </pre>

        {isLocked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-surface/70">
            <Lock className="size-5 text-foreground-muted" />
            <p className="text-sm text-foreground-muted">Purchase to view the full script</p>
          </div>
        )}
      </div>
    </div>
  );
}
