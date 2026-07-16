import { ResultCount } from "./result-count";
import { SortDropdown } from "./sort-dropdown";
import type { CategoryFilterState } from "../lib/filters";

interface CategoryToolbarProps {
  basePath: string;
  filters: CategoryFilterState;
  resultCount: number;
}

export function CategoryToolbar({ basePath, filters, resultCount }: CategoryToolbarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
      <ResultCount count={resultCount} />
      <SortDropdown basePath={basePath} filters={filters} />
    </div>
  );
}
