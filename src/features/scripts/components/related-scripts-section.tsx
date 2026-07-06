import { ScriptCard } from "./script-card";
import type { Script } from "@/types";

export function RelatedScriptsSection({ scripts }: { scripts: Script[] }) {
  if (scripts.length === 0) return null;

  return (
    <section className="mt-16">
      <h2 className="font-display text-sm font-medium uppercase tracking-wider text-foreground-subtle">
        Related shortcuts
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {scripts.map((script) => (
          <ScriptCard key={script.id} script={script} />
        ))}
      </div>
    </section>
  );
}
