import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import type { Category, Script } from "@/types";

interface CategoryPreviewCardProps {
  category: Category;
  icon: LucideIcon;
  scripts: Script[];
  /** How many shortcut rows to show before "View all". Tune here, not by
   * hand-editing markup, if the row count ever needs to change. */
  maxRows?: number;
}

/**
 * The lead tile in the homepage's category bento grid — richer than its
 * sibling tiles on purpose, so it reads as "a taste of what's inside"
 * rather than a label. Sibling tiles stay the plain icon/title/description
 * `<a>` (see `page.tsx`); this one has its own interactive rows, so it
 * can't itself be a single anchor (nested `<a>` is invalid HTML).
 */
export function CategoryPreviewCard({ category, icon: Icon, scripts, maxRows = 3 }: CategoryPreviewCardProps) {
  const previewScripts = scripts.slice(0, maxRows);

  return (
    <div className="glow-hover group flex flex-col rounded-xl border border-border bg-surface p-6 transition-colors sm:col-span-2 sm:row-span-2">
      <Icon className="size-6 text-accent-link" />
      <h3 className="mt-4 font-display text-lg font-medium">{category.name}</h3>
      <p className="mt-1 text-sm text-foreground-muted">{category.description}</p>

      <div className="mt-5 -mx-2">
        {previewScripts.map((script) => (
          <Link
            key={script.id}
            href={`/scripts/${script.slug}`}
            className="group/row flex items-center justify-between gap-4 border-t border-foreground/[0.12] px-2 py-3.5 transition-colors first:border-t-0 hover:bg-surface-elevated"
          >
            <span className="truncate text-sm text-foreground" title={script.name}>
              {script.name}
            </span>
            {script.cliCommand && (
              <span className="shrink-0 rounded-full border border-border-strong bg-background/40 px-2.5 py-1 font-mono text-[11px] text-foreground-subtle transition-colors group-hover/row:border-accent-link">
                {script.cliCommand}
              </span>
            )}
          </Link>
        ))}
      </div>

      <Link
        href={`/categories/${category.slug}`}
        className="mt-auto self-end pt-4 text-sm text-accent-link hover:underline"
      >
        View all &rarr;
      </Link>
    </div>
  );
}
