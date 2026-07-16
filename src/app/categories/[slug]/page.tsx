import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { catalog } from "@/services/catalog";
import { CategorySidebar } from "@/features/categories/components/category-sidebar";
import { CategoryToolbar } from "@/features/categories/components/category-toolbar";
import { CategoryEmptyState } from "@/features/categories/components/category-empty-state";
import { MobileFilterDrawer } from "@/features/categories/components/mobile-filter-drawer";
import { ScriptCard } from "@/features/scripts/components/script-card";
import {
  computeCategoryFilterCounts,
  countActiveFilters,
  filterScripts,
  parseCategoryFilters,
  sortScripts,
} from "@/features/categories/lib/filters";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await catalog.getCategoryBySlug(slug);
  if (!category) return {};

  return {
    title: `${category.name} — DevShortcuts`,
    description: category.description,
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug } = await params;
  const category = await catalog.getCategoryBySlug(slug);
  if (!category) notFound();

  const [scripts, rawSearchParams] = await Promise.all([
    catalog.getScriptsByCategory(category.id),
    searchParams,
  ]);

  const filters = parseCategoryFilters(rawSearchParams);
  const counts = computeCategoryFilterCounts(scripts);
  const visibleScripts = sortScripts(filterScripts(scripts, filters), filters.sort);
  const basePath = `/categories/${category.slug}`;

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16 sm:py-24">
      <header className="max-w-2xl">
        <p className="font-display text-sm font-medium uppercase tracking-wider text-foreground-subtle">
          Category
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {category.name}
        </h1>
        <p className="mt-3 text-foreground-muted">{category.description}</p>
      </header>

      <div className="mt-8 lg:hidden">
        <MobileFilterDrawer activeFilterCount={countActiveFilters(filters)}>
          <CategorySidebar basePath={basePath} filters={filters} counts={counts} />
        </MobileFilterDrawer>
      </div>

      <div className="mt-12 flex flex-col gap-10 lg:flex-row">
        <div className="hidden lg:block lg:w-56 lg:shrink-0">
          <CategorySidebar basePath={basePath} filters={filters} counts={counts} />
        </div>

        <div className="min-w-0 flex-1">
          <CategoryToolbar basePath={basePath} filters={filters} resultCount={visibleScripts.length} />

          {visibleScripts.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visibleScripts.map((script) => (
                <ScriptCard key={script.id} script={script} />
              ))}
            </div>
          ) : (
            <CategoryEmptyState basePath={basePath} filters={filters} />
          )}
        </div>
      </div>
    </main>
  );
}
