import * as React from "react";
import { cn } from "@/lib/utils";

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * Opts into the deeper 3D press treatment (`.kbd-live` in globals.css):
   * a more pronounced top-lit face + darker bottom edge, and a periodic
   * "press" loop. Reserved for the one hero command-palette keycap that's
   * meant to draw the eye — leave off everywhere else so the rest of the
   * `<Kbd>` instances (filters, CLI snippets) stay calm.
   */
  animated?: boolean;
}

/**
 * Renders text as a physical-looking keycap. This is the product's
 * signature visual element (see docs/DESIGN.md) — used for the
 * command-palette trigger, CLI snippets, and filter chips, so the
 * interface itself looks like the shortcuts it sells.
 */
export function Kbd({ className, children, animated, ...props }: KbdProps) {
  return (
    <kbd className={cn("kbd", animated && "kbd-live", className)} {...props}>
      {children}
    </kbd>
  );
}
