import type { Script } from "@/types";

type PriceableScript = Pick<Script, "pricingModel" | "priceUsd">;

export function formatScriptPrice(script: PriceableScript): string {
  return script.pricingModel === "free" ? "Free" : `$${script.priceUsd}`;
}

export function formatScriptCta(script: PriceableScript): string {
  return script.pricingModel === "free" ? "Get it free" : `Buy — $${script.priceUsd}`;
}

/** Price-text color role: free is informational (Miami Peach, same family
 * as the "time saved" badge); a paid price is a buy signal (Sunset Pink),
 * matching the CTA button it sits next to. */
export function getPriceColorClass(script: PriceableScript): string {
  return script.pricingModel === "free" ? "text-accent-peach" : "text-accent-signal";
}
