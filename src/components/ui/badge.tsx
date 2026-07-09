import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        neutral: "border-border-strong bg-surface-elevated text-foreground-muted",
        signal: "border-accent-signal/30 bg-accent-signal/10 text-accent-signal",
        link: "border-accent-link/30 bg-accent-link/10 text-accent-link",
        peach: "border-accent-peach/30 bg-accent-peach/10 text-accent-peach",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
