import type { PricingModel, Script, ScriptComplexity } from "@/types";

export type PriceFilter = "all" | "free" | "paid";
export type SortOption = "recommended" | "price-asc" | "price-desc" | "name";

export interface CategoryFilterState {
  complexity: ScriptComplexity | "all";
  price: PriceFilter;
  tags: string[];
  sort: SortOption;
}

export const DEFAULT_CATEGORY_FILTERS: CategoryFilterState = {
  complexity: "all",
  price: "all",
  tags: [],
  sort: "recommended",
};

const COMPLEXITY_VALUES: ScriptComplexity[] = ["beginner", "intermediate", "pro"];
const SORT_VALUES: SortOption[] = ["recommended", "price-asc", "price-desc", "name"];

type RawSearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/** Reads the parsed, type-safe filter state out of a page's raw `searchParams`. */
export function parseCategoryFilters(searchParams: RawSearchParams): CategoryFilterState {
  const complexity = firstValue(searchParams.complexity);
  const price = firstValue(searchParams.price);
  const sort = firstValue(searchParams.sort);
  const tags = firstValue(searchParams.tags);

  return {
    complexity: COMPLEXITY_VALUES.includes(complexity as ScriptComplexity)
      ? (complexity as ScriptComplexity)
      : "all",
    price: price === "free" || price === "paid" ? price : "all",
    tags: tags ? tags.split(",").filter(Boolean) : [],
    sort: SORT_VALUES.includes(sort as SortOption) ? (sort as SortOption) : "recommended",
  };
}

export interface CategoryFilterCounts {
  complexity: Record<ScriptComplexity, number>;
  price: Record<"free" | "paid", number>;
  tags: Record<string, number>;
}

/**
 * How many scripts in this category match each filter option, computed
 * over the full unfiltered category so counts stay stable as the user
 * toggles filters (rather than re-faceting on every change).
 */
export function computeCategoryFilterCounts(scripts: Script[]): CategoryFilterCounts {
  const complexity: Record<ScriptComplexity, number> = { beginner: 0, intermediate: 0, pro: 0 };
  const price: Record<"free" | "paid", number> = { free: 0, paid: 0 };
  const tags: Record<string, number> = {};

  for (const script of scripts) {
    complexity[script.complexity]++;
    price[script.pricingModel === "free" ? "free" : "paid"]++;
    for (const tag of script.compatibility) {
      tags[tag] = (tags[tag] ?? 0) + 1;
    }
  }

  return { complexity, price, tags };
}

function matchesPriceFilter(pricingModel: PricingModel, price: PriceFilter): boolean {
  return price === "free" ? pricingModel === "free" : pricingModel !== "free";
}

export function filterScripts(scripts: Script[], filters: CategoryFilterState): Script[] {
  return scripts.filter((script) => {
    if (filters.complexity !== "all" && script.complexity !== filters.complexity) return false;
    if (filters.price !== "all" && !matchesPriceFilter(script.pricingModel, filters.price)) return false;
    if (filters.tags.length > 0 && !filters.tags.every((tag) => script.compatibility.includes(tag))) {
      return false;
    }
    return true;
  });
}

const SCRIPT_COMPARATORS: Record<SortOption, (a: Script, b: Script) => number> = {
  recommended: (a, b) =>
    Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) || a.name.localeCompare(b.name),
  "price-asc": (a, b) => (a.priceUsd ?? 0) - (b.priceUsd ?? 0),
  "price-desc": (a, b) => (b.priceUsd ?? 0) - (a.priceUsd ?? 0),
  name: (a, b) => a.name.localeCompare(b.name),
};

export function sortScripts(scripts: Script[], sort: SortOption): Script[] {
  return [...scripts].sort(SCRIPT_COMPARATORS[sort]);
}

export function toggleTag(tags: string[], tag: string): string[] {
  return tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag];
}

/** How many distinct filters are active — drives the sidebar's "Clear"
 * link visibility and the mobile drawer trigger's count badge. */
export function countActiveFilters(filters: CategoryFilterState): number {
  return (
    (filters.complexity !== "all" ? 1 : 0) +
    (filters.price !== "all" ? 1 : 0) +
    filters.tags.length
  );
}

/** Serializes filter state back into a query string, omitting default values. */
export function buildCategoryHref(basePath: string, filters: CategoryFilterState): string {
  const params = new URLSearchParams();
  if (filters.complexity !== "all") params.set("complexity", filters.complexity);
  if (filters.price !== "all") params.set("price", filters.price);
  if (filters.tags.length > 0) params.set("tags", filters.tags.join(","));
  if (filters.sort !== "recommended") params.set("sort", filters.sort);

  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}
