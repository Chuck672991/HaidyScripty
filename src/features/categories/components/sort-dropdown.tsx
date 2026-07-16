"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { buildCategoryHref, type CategoryFilterState, type SortOption } from "../lib/filters";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name", label: "Name" },
];

interface SortDropdownProps {
  basePath: string;
  filters: CategoryFilterState;
}

/** Compact "Sort: X" dropdown, replacing four always-visible chips.
 * Selection still navigates via `href` (filters are URL state, not
 * client state) — this component only owns whether the menu is open. */
export function SortDropdown({ basePath, filters }: SortDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const activeOption = SORT_OPTIONS.find((option) => option.value === filters.sort) ?? SORT_OPTIONS[0];

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-md border border-border-strong bg-surface px-3 py-1.5 font-mono text-xs text-foreground-muted transition-colors hover:border-accent-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-link focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        Sort: {activeOption.label}
        <ChevronDown className={cn("size-3.5 transition-transform duration-150", open && "rotate-180")} />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Sort by"
          className="absolute right-0 top-[calc(100%+8px)] z-20 w-56 overflow-hidden rounded-lg border border-border-strong bg-surface-elevated py-1 shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
        >
          {SORT_OPTIONS.map((option) => {
            const active = option.value === filters.sort;
            return (
              <Link
                key={option.value}
                href={buildCategoryHref(basePath, { ...filters, sort: option.value })}
                role="option"
                aria-selected={active}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center justify-between gap-3 px-3 py-2 text-sm transition-colors hover:bg-surface",
                  active ? "text-accent-link" : "text-foreground-muted",
                )}
              >
                {option.label}
                {active && <Check className="size-3.5 shrink-0" />}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
