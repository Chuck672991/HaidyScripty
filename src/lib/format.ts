import type { Script } from "@/types";

type PriceableScript = Pick<Script, "pricingModel" | "priceUsd">;

export function formatScriptPrice(script: PriceableScript): string {
  return script.pricingModel === "free" ? "Free" : `$${script.priceUsd}`;
}

export function formatScriptCta(script: PriceableScript): string {
  return script.pricingModel === "free" ? "Get it free" : `Buy — $${script.priceUsd}`;
}
