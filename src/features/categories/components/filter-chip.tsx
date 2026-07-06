import Link from "next/link";
import type { ReactNode } from "react";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

interface FilterChipProps {
  href: string;
  active: boolean;
  children: ReactNode;
}

/**
 * A filter/sort option rendered as a keycap (DESIGN.md: filter chips
 * should look like literal keyboard shortcuts, reusing `<Kbd>` rather
 * than introducing a second chip style). Navigates via `href` — filters
 * are URL state, not client component state.
 */
export function FilterChip({ href, active, children }: FilterChipProps) {
  return (
    <Link
      href={href}
      aria-current={active ? "true" : undefined}
      className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-link focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <Kbd className={cn(active && "kbd-active")}>{children}</Kbd>
    </Link>
  );
}
