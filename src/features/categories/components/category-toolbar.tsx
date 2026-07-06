import { FilterChip } from "./filter-chip";
import { buildCategoryHref, type CategoryFilterState, type SortOption } from "../lib/filters";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name", label: "Name" },
];

interface CategoryToolbarProps {
  basePath: string;
  filters: CategoryFilterState;
  resultCount: number;
}

export function CategoryToolbar({ basePath, filters, resultCount }: CategoryToolbarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
      <p className="text-sm text-foreground-muted">
        {resultCount} {resultCount === 1 ? "shortcut" : "shortcuts"}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-foreground-subtle">Sort</span>
        {SORT_OPTIONS.map((option) => (
          <FilterChip
            key={option.value}
            active={filters.sort === option.value}
            href={buildCategoryHref(basePath, { ...filters, sort: option.value })}
          >
            {option.label}
          </FilterChip>
        ))}
      </div>
    </div>
  );
}
