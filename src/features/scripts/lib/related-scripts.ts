import type { Script } from "@/types";

const DEFAULT_LIMIT = 3;

/** Other scripts from the same category, excluding the current one. */
export function getRelatedScripts(
  categoryScripts: Script[],
  currentScript: Script,
  limit = DEFAULT_LIMIT,
): Script[] {
  return categoryScripts.filter((script) => script.id !== currentScript.id).slice(0, limit);
}
