"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatScriptCta } from "@/lib/format";
import type { Script } from "@/types";

/**
 * Placeholder purchase behavior — there's no PaymentService yet (build
 * order step 7 wires real Stripe checkout to this button). Confirms
 * locally so the flow reads as considered rather than a dead button.
 */
export function PurchaseButton({ script }: { script: Pick<Script, "pricingModel" | "priceUsd"> }) {
  const [confirmed, setConfirmed] = useState(false);

  if (confirmed) {
    return (
      <Button variant="outline" size="lg" className="w-full" disabled>
        {script.pricingModel === "free" ? "Downloaded ✓" : "Purchased ✓"}
      </Button>
    );
  }

  return (
    <Button variant="signal" size="lg" className="w-full" onClick={() => setConfirmed(true)}>
      {formatScriptCta(script)}
    </Button>
  );
}
