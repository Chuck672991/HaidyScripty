/**
 * Domain types shared across features. Keep these framework-agnostic
 * (no React/Next imports here) so they can be reused by services,
 * server components, and future API routes without coupling.
 */

export type ScriptComplexity = "beginner" | "intermediate" | "pro";

export type PricingModel = "free" | "one-time" | "subscription";

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  /** lucide-react icon name, resolved by the UI layer — kept as a
   * string here so this type has no dependency on a UI library. */
  icon: string;
}

export interface Script {
  id: string;
  slug: string;
  categoryId: Category["id"];
  name: string;
  tagline: string;
  description: string;
  /** e.g. "Saves ~4 hours of setup" — the "time saved" badge. */
  timeSavedLabel: string;
  complexity: ScriptComplexity;
  pricingModel: PricingModel;
  priceUsd: number | null;
  /** e.g. ["Next.js 15", "Node 20+", "TypeScript"] */
  compatibility: string[];
  /** The literal CLI invocation shown as a kbd chip, e.g. "npx devshortcuts add auth-kit" */
  cliCommand?: string;
  isFeatured?: boolean;
  /** A representative excerpt shown in the detail page's code preview.
   * Blurred in the UI for paid scripts until real purchase logic exists. */
  previewCode?: string;
}

export interface Review {
  id: string;
  scriptId: Script["id"];
  authorName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  createdAt: string;
}
