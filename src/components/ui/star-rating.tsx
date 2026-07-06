import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  className?: string;
}

/** Rendered neutral (not an accent color) — a rating is informational, not a buy/AI action. */
export function StarRating({ rating, className }: StarRatingProps) {
  const filled = Math.round(rating);

  return (
    <div
      role="img"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
      className={cn("flex items-center gap-0.5", className)}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={cn("size-3.5", i < filled ? "fill-foreground text-foreground" : "text-border-strong")}
        />
      ))}
    </div>
  );
}
