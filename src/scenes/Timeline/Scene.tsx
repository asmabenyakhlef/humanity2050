"use client";

import { Line } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { IcosahedronGeometry, MeshBasicMaterial, SphereGeometry } from "three";
import { FIRST_YEAR, LAST_YEAR, PRESENT_YEAR } from "@/lib/timeline";
import type { TimelineMarker } from "@/server/queries/events";
import { readToken } from "../readToken";

const DECADES = [2010, 2020, 2030, 2040];
const SPAN = LAST_YEAR - FIRST_YEAR;

// Shared geometries: created once, reused by every marker.
const historyGeometry = new SphereGeometry(0.06, 16, 12);
const futureGeometry = new IcosahedronGeometry(0.085, 0);

/**
 * Placeholder hero scene: the 2006–2046 axis, its two eras, one marker per record.
 * Sized from the viewport so it sits in the hero's empty lower-left area, clear of the text.
 */
export function TimelineScene({ markers }: { markers: TimelineMarker[] }) {
  const { width, height } = useThree((state) => state.viewport);
  const invalidate = useThree((state) => state.invalidate);

  // frameloop="demand": drei <Line> updates geometry/resolution without requesting a frame, and a
  // single frame can land before those updates. Request a few frames after each layout change; idle = 0 fps.
  useEffect(() => invalidate(3), [width, height, invalidate]);

  const palette = useMemo(() => {
    const history = readToken("--color-era-history");
    const future = readToken("--color-era-future");
    return {
      history,
      future,
      dim: readToken("--color-fg-2"),
      signal: readToken("--color-signal"),
      historyMaterial: new MeshBasicMaterial({ color: history }),
      futureMaterial: new MeshBasicMaterial({ color: future, wireframe: true }),
    };
  }, []);

  if (!width || !height) return null;
  const length = width * 0.46;
  const toX = (year: number) => ((year - FIRST_YEAR) / SPAN) * length;
  const stem = height * 0.06;

  return (
    <group position={[-width / 2 + width * 0.035, -height * 0.24, 0]} rotation={[0.12, -0.28, 0]}>
      <Line points={[[0, 0, 0], [toX(PRESENT_YEAR), 0, 0]]} color={palette.history} lineWidth={1.5} />
      <Line
        points={[[toX(PRESENT_YEAR), 0, 0], [length, 0, 0]]}
        color={palette.future}
        lineWidth={1.5}
        dashed
        dashSize={0.1}
        gapSize={0.07}
      />
      <Line points={[[toX(PRESENT_YEAR), -stem, 0], [toX(PRESENT_YEAR), stem * 2.2, 0]]} color={palette.signal} lineWidth={1} />
      {DECADES.map((year) => (
        <Line key={year} points={[[toX(year), -0.08, 0], [toX(year), 0.08, 0]]} color={palette.dim} lineWidth={1} />
      ))}
      {markers.map((marker) => {
        const historical = marker.kind === "historical";
        return (
          <group key={marker.slug} position={[toX(marker.year), 0, 0]}>
            <Line
              points={[[0, 0, 0], [0, stem, 0]]}
              color={historical ? palette.history : palette.future}
              lineWidth={0.75}
              transparent
              opacity={0.5}
            />
            <mesh
              position={[0, stem, 0]}
              geometry={historical ? historyGeometry : futureGeometry}
              material={historical ? palette.historyMaterial : palette.futureMaterial}
            />
          </group>
        );
      })}
    </group>
  );
}
