import { StarRating } from "@/components/ui/star-rating";
import { getAverageRating } from "@/features/scripts/lib/reviews";
import type { Review } from "@/types";

export function ReviewsSection({ reviews }: { reviews: Review[] }) {
  const average = getAverageRating(reviews);

  return (
    <section className="mt-16">
      <div className="flex items-center gap-3">
        <h2 className="font-display text-sm font-medium uppercase tracking-wider text-foreground-subtle">
          Reviews
        </h2>
        {average !== null && (
          <span className="flex items-center gap-1.5 text-sm text-foreground-muted">
            <StarRating rating={average} />
            {average.toFixed(1)} ({reviews.length})
          </span>
        )}
      </div>

      {reviews.length === 0 ? (
        <p className="mt-4 text-sm text-foreground-muted">No reviews yet — be the first.</p>
      ) : (
        <ul className="mt-4 space-y-4">
          {reviews.map((review) => (
            <li key={review.id} className="rounded-xl border border-border bg-surface p-5">
              <div className="flex items-center justify-between">
                <span className="font-medium">{review.authorName}</span>
                <StarRating rating={review.rating} />
              </div>
              <p className="mt-2 text-sm text-foreground-muted">{review.comment}</p>
              <time dateTime={review.createdAt} className="mt-3 block text-xs text-foreground-subtle">
                {new Date(review.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
