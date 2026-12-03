"use client";

import { Line } from "@react-three/drei";
import { useMemo } from "react";
import { readToken } from "../readToken";

// Placeholder geometry: the 2006–2046 axis split into its two eras.
const START = 2006;
const PRESENT = 2026;
const END = 2046;
const UNITS_PER_YEAR = 0.3;
const toX = (year: number) => (year - (START + END) / 2) * UNITS_PER_YEAR;
const DECADES = [2010, 2020, 2030, 2040];

export function TimelineScene() {
  const colors = useMemo(
    () => ({
      history: readToken("--color-era-history"),
      future: readToken("--color-era-future"),
      dim: readToken("--color-fg-2"),
    }),
    [],
  );

  return (
    <group rotation={[0.18, -0.35, 0]}>
      <Line points={[[toX(START), 0, 0], [toX(PRESENT), 0, 0]]} color={colors.history} lineWidth={1.5} />
      <Line
        points={[[toX(PRESENT), 0, 0], [toX(END), 0, 0]]}
        color={colors.future}
        lineWidth={1.5}
        dashed
        dashSize={0.12}
        gapSize={0.08}
      />
      {DECADES.map((year) => (
        <Line
          key={year}
          points={[[toX(year), -0.12, 0], [toX(year), 0.12, 0]]}
          color={colors.dim}
          lineWidth={1}
        />
      ))}
    </group>
  );
}
