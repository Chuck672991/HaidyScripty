"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Drawer } from "@/components/ui/drawer";

interface MobileFilterDrawerProps {
  activeFilterCount: number;
  children: React.ReactNode;
}

/** Mobile-only entry point into the filter sidebar: a "Filters" button
 * (badged with the active-filter count) that opens the sidebar's content
 * inside the shared `Drawer` primitive. Hidden at `lg` and up, where the
 * sidebar renders inline instead — see `app/categories/[slug]/page.tsx`. */
export function MobileFilterDrawer({ activeFilterCount, children }: MobileFilterDrawerProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2 text-sm text-foreground transition-colors hover:border-accent-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-link focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <SlidersHorizontal className="size-4" />
        Filters
        {activeFilterCount > 0 && (
          <span className="flex size-5 items-center justify-center rounded-full bg-accent-link text-[11px] font-semibold text-accent-link-foreground">
            {activeFilterCount}
          </span>
        )}
      </button>

      <Drawer open={open} onClose={() => setOpen(false)} title="Filters">
        {children}
      </Drawer>
    </div>
  );
}
