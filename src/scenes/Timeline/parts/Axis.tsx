"use client";

import { Grid, Line } from "@react-three/drei";
import { useMemo } from "react";
import { FIRST_YEAR, LAST_YEAR, PRESENT_YEAR } from "@/lib/timeline";
import type { Palette } from "../palette";
import { LabelAnchor } from "./LabelAnchor";

type Props = { length: number; toX: (year: number) => number; stem: number; palette: Palette };

export const DECADE_LABELS = [2006, 2016, 2026, 2036, 2046];
type Point = [number, number, number];

/**
 * Axis (solid amber past, dashed cyan future), yearly ticks in one draw call, violet "present" plane,
 * floor grid. Year and "present" labels are DOM (Labels.tsx), pinned here by anchors.
 */
export function Axis({ length, toX, stem, palette }: Props) {
  const present = toX(PRESENT_YEAR);

  const ticks = useMemo(() => {
    const points: Point[] = [];
    for (let year = FIRST_YEAR; year <= LAST_YEAR; year++) {
      const h = year % 10 === 0 ? 0.09 : 0.035;
      points.push([toX(year), -h, 0], [toX(year), h, 0]);
    }
    return points;
  }, [toX]);

  return (
    <group>
      <Grid
        position={[length / 2, -0.01, 0]}
        args={[length * 1.15, 2.4]}
        cellSize={length / 40}
        cellThickness={0.6}
        cellColor={palette.gridCell}
        sectionSize={length / 4}
        sectionThickness={1}
        sectionColor={palette.gridSection}
        fadeDistance={14}
        fadeStrength={1.6}
      />
      <Line points={[[0, 0, 0], [present, 0, 0]]} color={palette.history} lineWidth={1.6} />
      <Line
        points={[[present, 0, 0], [length, 0, 0]]}
        color={palette.future}
        lineWidth={1.6}
        dashed
        dashSize={0.1}
        gapSize={0.07}
      />
      <Line segments points={ticks} color={palette.dim} lineWidth={1} transparent opacity={0.7} />

      {/* The present: a faint violet plane across the axis, the only violet in the scene. */}
      <mesh position={[present, stem * 1.1, 0]} rotation={[0, Math.PI / 2, 0]} material={palette.materials.present}>
        <planeGeometry args={[1.4, stem * 3.2]} />
      </mesh>
      <Line points={[[present, -stem * 0.5, 0], [present, stem * 2.7, 0]]} color={palette.violet} lineWidth={1} />
      <LabelAnchor id="present" position={[present, stem * 2.95, 0]} />
      {DECADE_LABELS.map((year) => (
        <LabelAnchor key={year} id={`year-${year}`} position={[toX(year), -0.28, 0]} />
      ))}
    </group>
  );
}
