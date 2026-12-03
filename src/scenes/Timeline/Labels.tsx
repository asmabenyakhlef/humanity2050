"use client";

import type { TimelineNode } from "@/server/queries/events";
import { useActiveNode } from "../activeNode";
import { labelRef } from "../labelLayer";
import type { StageLabels } from "../Stage";
import { DECADE_LABELS } from "./parts/Axis";

type Props = { nodes: TimelineNode[]; labels: StageLabels };

// Hidden until a LabelAnchor positions it (inline visibility overrides `invisible`).
const pinned = "invisible absolute left-0 top-0 whitespace-nowrap will-change-transform";

/**
 * DOM overlay for the timeline scene: decade years, the "present" marker and the active-node
 * card. Lives inside the Stage container, so it exists only where the stage does. Decorative:
 * the HTML rail (TimelineNodeLinks) carries the same information for assistive tech.
 */
export function TimelineLabels({ nodes, labels }: Props) {
  const active = useActiveNode();
  const node = active ? nodes.find((n) => n.slug === active) : undefined;
  const historical = node?.kind === "historical";

  return (
    <div className="pointer-events-none absolute inset-0 select-none overflow-hidden">
      <span ref={labelRef("present")} className={`${pinned} font-mono text-label uppercase text-violet`}>
        {labels.present}
      </span>
      {DECADE_LABELS.map((year) => (
        <span key={year} ref={labelRef(`year-${year}`)} className={`${pinned} font-mono text-label tabular-nums text-fg-2`}>
          {year}
        </span>
      ))}
      {node && (
        <div ref={labelRef("active")} className={`${pinned} glass max-w-64 whitespace-normal px-3 py-2`}>
          <p className={`font-mono text-label tabular-nums ${historical ? "text-era-history" : "text-era-future"}`}>
            {node.label}
          </p>
          <p className="mt-1 text-sm leading-snug text-fg-0">{node.title}</p>
          <p className="mt-1 font-mono text-label uppercase text-accent">{labels.open} →</p>
        </div>
      )}
    </div>
  );
}
