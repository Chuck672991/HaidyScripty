import type { Category, Review, Script } from "@/types";

/**
 * Contract for anything that can serve the script catalog.
 *
 * Why an interface at all (Dependency Inversion Principle): the UI and
 * the AI assistant should depend on THIS shape, never on "the static
 * array" or "the Supabase client" directly. When the catalog moves to
 * a real database, only `StaticCatalogService` gets replaced (e.g. by
 * a `SupabaseCatalogService`) — nothing else in the app changes.
 */
export interface CatalogService {
  getCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | null>;
  getScripts(): Promise<Script[]>;
  getScriptBySlug(slug: string): Promise<Script | null>;
  getScriptsByCategory(categoryId: string): Promise<Script[]>;
  getFeaturedScripts(): Promise<Script[]>;
  getReviewsByScript(scriptId: string): Promise<Review[]>;
}

/**
 * MVP implementation: served from the static seed data in
 * `src/config/catalog-data.ts`. Swap this out (not the interface)
 * once scripts are stored in a database.
 */
export class StaticCatalogService implements CatalogService {
  constructor(
    private readonly categories: Category[],
    private readonly scripts: Script[],
    private readonly reviews: Review[],
  ) {}

  async getCategories(): Promise<Category[]> {
    return this.categories;
  }

  async getCategoryBySlug(slug: string): Promise<Category | null> {
    return this.categories.find((c) => c.slug === slug) ?? null;
  }

  async getScripts(): Promise<Script[]> {
    return this.scripts;
  }

  async getScriptBySlug(slug: string): Promise<Script | null> {
    return this.scripts.find((s) => s.slug === slug) ?? null;
  }

  async getScriptsByCategory(categoryId: string): Promise<Script[]> {
    return this.scripts.filter((s) => s.categoryId === categoryId);
  }

  async getFeaturedScripts(): Promise<Script[]> {
    return this.scripts.filter((s) => s.isFeatured);
  }

  async getReviewsByScript(scriptId: string): Promise<Review[]> {
    return this.reviews.filter((r) => r.scriptId === scriptId);
  }
}
