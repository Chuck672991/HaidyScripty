"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Kbd } from "@/components/ui/kbd";

const QUERIES = [
  "set up multiple Next.js repos with shared auth",
  "add Stripe webhooks to an Express API",
  "generate .env files from a schema",
  "wire up GitHub Actions deploy for a monorepo",
];

const TYPE_MS = 38;
const DELETE_MS = 20;
const HOLD_MS = 4000;

/**
 * Types `QUERIES` on a loop (type -> hold -> delete -> next), so the
 * homepage's command-palette trigger reads as alive rather than static
 * copy. Respects `prefers-reduced-motion` by freezing on the first query.
 */
function useTypedQuery() {
  const [text, setText] = useState(QUERIES[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout>;
    let queryIndex = 0;

    const typeQuery = (charIndex: number) => {
      if (cancelled) return;
      const query = QUERIES[queryIndex];
      if (charIndex <= query.length) {
        setText(query.slice(0, charIndex));
        timeoutId = setTimeout(() => typeQuery(charIndex + 1), TYPE_MS);
      } else {
        timeoutId = setTimeout(() => deleteQuery(query.length), HOLD_MS);
      }
    };

    const deleteQuery = (charIndex: number) => {
      if (cancelled) return;
      const query = QUERIES[queryIndex];
      if (charIndex >= 0) {
        setText(query.slice(0, charIndex));
        timeoutId = setTimeout(() => deleteQuery(charIndex - 1), DELETE_MS);
      } else {
        queryIndex = (queryIndex + 1) % QUERIES.length;
        timeoutId = setTimeout(() => typeQuery(0), TYPE_MS);
      }
    };

    timeoutId = setTimeout(() => {
      setText("");
      typeQuery(0);
    }, 0);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, []);

  return text;
}

/** The homepage's ⌘K command-palette trigger — the product's signature
 * element, so it's the one thing in the hero allowed to move on its own. */
export function CommandTrigger() {
  const typed = useTypedQuery();

  return (
    <button
      type="button"
      className="group flex w-full max-w-xl cursor-pointer items-center gap-3 rounded-lg border border-border-strong bg-surface px-4 py-3 text-left text-foreground-muted transition-[border-color,background-color,box-shadow] duration-200 hover:border-accent-link hover:bg-surface-elevated hover:shadow-[0_0_24px_rgba(0,240,255,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-link focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      aria-label="Open command palette"
    >
      <Search className="size-4 shrink-0" />
      <span className="min-w-0 flex-1 font-mono text-sm">
        <span aria-hidden="true">
          {typed || " "}
          <span className="typing-cursor" />
        </span>
        <span className="sr-only">
          Try describing a task, like &ldquo;set up multiple Next.js repos with shared auth&rdquo;
        </span>
      </span>
      <Kbd animated>&#8984; K</Kbd>
    </button>
  );
}
