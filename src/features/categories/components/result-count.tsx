"use client";

import { useEffect, useRef, useState } from "react";

/** "N shortcuts found" — plays a brief tick when `count` changes (a
 * filter was toggled), so the page reads as live rather than a silent
 * server round-trip swapping the grid underneath you. */
export function ResultCount({ count }: { count: number }) {
  const [pulseKey, setPulseKey] = useState(0);
  const previousCount = useRef(count);

  useEffect(() => {
    if (previousCount.current !== count) {
      previousCount.current = count;
      setPulseKey((key) => key + 1);
    }
  }, [count]);

  return (
    <p className="font-mono text-sm text-foreground-muted">
      <span key={pulseKey} className={pulseKey > 0 ? "result-count-pulse" : undefined}>
        {count}
      </span>{" "}
      {count === 1 ? "shortcut" : "shortcuts"} found
    </p>
  );
}
