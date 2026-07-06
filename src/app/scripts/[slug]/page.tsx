import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { catalog } from "@/services/catalog";
import { CodePreview } from "@/features/scripts/components/code-preview";
import { PurchasePanel } from "@/features/scripts/components/purchase-panel";
import { ReviewsSection } from "@/features/scripts/components/reviews-section";
import { RelatedScriptsSection } from "@/features/scripts/components/related-scripts-section";
import { getRelatedScripts } from "@/features/scripts/lib/related-scripts";

interface ScriptPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ScriptPageProps): Promise<Metadata> {
  const { slug } = await params;
  const script = await catalog.getScriptBySlug(slug);
  if (!script) return {};

  return {
    title: `${script.name} — DevShortcuts`,
    description: script.tagline,
  };
}

export default async function ScriptPage({ params }: ScriptPageProps) {
  const { slug } = await params;
  const script = await catalog.getScriptBySlug(slug);
  if (!script) notFound();

  const [categories, categoryScripts, reviews] = await Promise.all([
    catalog.getCategories(),
    catalog.getScriptsByCategory(script.categoryId),
    catalog.getReviewsByScript(script.id),
  ]);

  const category = categories.find((c) => c.id === script.categoryId);
  const relatedScripts = getRelatedScripts(categoryScripts, script);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16 sm:py-24">
      {category && (
        <Link href={`/categories/${category.slug}`} className="text-sm text-accent-link hover:underline">
          &larr; {category.name}
        </Link>
      )}

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0">
          <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {script.name}
          </h1>
          <p className="mt-3 text-lg text-foreground-muted">{script.tagline}</p>
          <p className="mt-6 max-w-2xl text-foreground-muted">{script.description}</p>

          <div className="mt-8">
            <CodePreview script={script} />
          </div>

          <ReviewsSection reviews={reviews} />
        </div>

        <PurchasePanel script={script} />
      </div>

      <RelatedScriptsSection scripts={relatedScripts} />
    </main>
  );
}
