import { StaticCatalogService, type CatalogService } from "@/services/catalog.service";
import { categories, scripts, reviews } from "@/config/catalog-data";

/**
 * Composition root: the single place in the app that decides which
 * CatalogService implementation is active. Every route/component
 * imports `catalog` from here and only ever talks to the
 * `CatalogService` interface — swapping to a database-backed service
 * later is a one-line change in this file.
 */
export const catalog: CatalogService = new StaticCatalogService(categories, scripts, reviews);
