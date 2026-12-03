"use client";

import { useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { FIRST_YEAR, LAST_YEAR } from "@/lib/timeline";
import type { TimelineNode } from "@/server/queries/events";
import { setActiveNode, useActiveNode } from "../activeNode";
import { readPalette } from "./palette";
import { Axis } from "./parts/Axis";
import { CameraRig } from "./parts/CameraRig";
import { EventNode } from "./parts/EventNode";

type Props = { nodes: TimelineNode[]; animate: boolean; onSelect: (slug: string) => void };

/**
 * Holographic 2006–2046 timeline. Sized from the viewport so it sits in the hero's empty
 * lower-left area, clear of the text. Nodes mirror the hero's HTML links via the active-node store.
 */
export function TimelineScene({ nodes, animate, onSelect }: Props) {
  const { width, height } = useThree((state) => state.viewport);
  const invalidate = useThree((state) => state.invalidate);
  const active = useActiveNode();
  const palette = useMemo(() => readPalette(), []);

  // frameloop="demand": drei <Line> and the DOM label anchors update only on rendered frames; ask for a few after changes.
  useEffect(() => invalidate(3), [width, height, active, invalidate]);

  if (!width || !height) return null;
  const length = width * 0.46;
  const toX = (year: number) => ((year - FIRST_YEAR) / (LAST_YEAR - FIRST_YEAR)) * length;
  const stem = height * 0.07;

  return (
    <>
      <CameraRig animate={animate} />
      <group position={[-width / 2 + width * 0.035, -height * 0.24, 0]} rotation={[0.12, -0.28, 0]}>
        <Axis length={length} toX={toX} stem={stem} palette={palette} />
        {nodes.map((node) => (
          <EventNode
            key={node.slug}
            node={node}
            x={toX(node.year)}
            stem={stem}
            palette={palette}
            active={active === node.slug}
            onHover={setActiveNode}
            onSelect={onSelect}
          />
        ))}
      </group>
    </>
  );
}
