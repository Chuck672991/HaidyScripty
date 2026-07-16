import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { buildCategoryHref, type CategoryFilterState } from "../lib/filters";

interface CategoryEmptyStateProps {
  basePath: string;
  filters: CategoryFilterState;
}

export function CategoryEmptyState({ basePath, filters }: CategoryEmptyStateProps) {
  const clearFiltersHref = buildCategoryHref(basePath, {
    ...filters,
    complexity: "all",
    price: "all",
    tags: [],
  });

  return (
    <div className="mt-12 flex flex-col items-center gap-5 py-12 text-center">
      <Kbd style={{ fontSize: "2.25rem" }} className="px-6 py-4">
        0
      </Kbd>
      <p className="text-foreground-muted">No shortcuts match those filters</p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link href={clearFiltersHref} className={buttonVariants({ variant: "ghost" })}>
          Clear filters
        </Link>
        <a
          href="mailto:hello@devshortcuts.dev?subject=Script%20request"
          className="text-sm text-accent-link hover:underline"
        >
          Request a script &rarr;
        </a>
      </div>
    </div>
  );
}
