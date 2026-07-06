import Link from "next/link";
import type { ReactNode } from "react";
import { FilterChip } from "./filter-chip";
import { buildCategoryHref, toggleTag, type CategoryFilterState } from "../lib/filters";
import type { ScriptComplexity } from "@/types";

const COMPLEXITY_OPTIONS: { value: ScriptComplexity; label: string }[] = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "pro", label: "Pro" },
];

const PRICE_OPTIONS: { value: "free" | "paid"; label: string }[] = [
  { value: "free", label: "Free" },
  { value: "paid", label: "Paid" },
];

interface CategorySidebarProps {
  basePath: string;
  filters: CategoryFilterState;
  availableTags: string[];
}

export function CategorySidebar({ basePath, filters, availableTags }: CategorySidebarProps) {
  const hasActiveFilters =
    filters.complexity !== "all" || filters.price !== "all" || filters.tags.length > 0;

  return (
    <aside className="w-full shrink-0 lg:w-56">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-sm font-medium uppercase tracking-wider text-foreground-subtle">
          Filter
        </h2>
        {hasActiveFilters && (
          <Link
            href={buildCategoryHref(basePath, { ...filters, complexity: "all", price: "all", tags: [] })}
            className="text-xs text-foreground-muted underline-offset-4 hover:text-foreground hover:underline"
          >
            Clear
          </Link>
        )}
      </div>

      <FilterGroup label="Complexity">
        {COMPLEXITY_OPTIONS.map((option) => (
          <FilterChip
            key={option.value}
            active={filters.complexity === option.value}
            href={buildCategoryHref(basePath, {
              ...filters,
              complexity: filters.complexity === option.value ? "all" : option.value,
            })}
          >
            {option.label}
          </FilterChip>
        ))}
      </FilterGroup>

      <FilterGroup label="Price">
        {PRICE_OPTIONS.map((option) => (
          <FilterChip
            key={option.value}
            active={filters.price === option.value}
            href={buildCategoryHref(basePath, {
              ...filters,
              price: filters.price === option.value ? "all" : option.value,
            })}
          >
            {option.label}
          </FilterChip>
        ))}
      </FilterGroup>

      {availableTags.length > 0 && (
        <FilterGroup label="Compatibility">
          {availableTags.map((tag) => (
            <FilterChip
              key={tag}
              active={filters.tags.includes(tag)}
              href={buildCategoryHref(basePath, { ...filters, tags: toggleTag(filters.tags, tag) })}
            >
              {tag}
            </FilterChip>
          ))}
        </FilterGroup>
      )}
    </aside>
  );
}

function FilterGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-6 first:mt-8">
      <h3 className="text-xs font-medium text-foreground-subtle">{label}</h3>
      <div className="mt-2 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
