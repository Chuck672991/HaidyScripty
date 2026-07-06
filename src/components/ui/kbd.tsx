import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Renders text as a physical-looking keycap. This is the product's
 * signature visual element (see docs/DESIGN.md) — used for the
 * command-palette trigger, CLI snippets, and filter chips, so the
 * interface itself looks like the shortcuts it sells.
 */
export function Kbd({ className, children, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <kbd className={cn("kbd", className)} {...props}>
      {children}
    </kbd>
  );
}
