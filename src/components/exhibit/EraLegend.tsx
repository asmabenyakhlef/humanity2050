import { eraBorder, eraText } from "@/lib/era";
import type { Dictionary } from "@/server/dictionaries";

const KINDS = ["historical", "speculative"] as const;

export function EraLegend({ dict }: { dict: Dictionary }) {
  return (
    <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
      {KINDS.map((kind) => (
        <div key={kind} className={`border-l pl-4 ${eraBorder[kind]}`}>
          <dt className={`font-mono text-label tabular-nums ${eraText[kind]}`}>{dict.eras[kind].range}</dt>
          <dd className="mt-1 font-display text-h3 text-fg-0">{dict.eras[kind].label}</dd>
          <dd className="text-sm text-fg-1">{dict.eras[kind].note}</dd>
        </div>
      ))}
    </dl>
  );
}
