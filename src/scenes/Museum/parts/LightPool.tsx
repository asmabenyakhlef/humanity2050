"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { MathUtils, Object3D, type SpotLight } from "three";
import { corridor, exhibit } from "@/config/museum";
import type { Stop } from "@/lib/corridor";
import type { MuseumPalette } from "../palette";
import { stage } from "../stage";
import { useMuseum } from "../store";

const { spot } = exhibit;
const size = corridor.lightNeighbours * 2 + 1;
const top = corridor.height - 0.15;

const stopForSlot = (slot: number, index: number) => {
  const first = index - corridor.lightNeighbours;
  return first + ((((slot - first) % size) + size) % size);
};

type LightProps = { stop: Stop | undefined; stopIndex: number; active: boolean; palette: MuseumPalette };

function PoolLight({ stop, stopIndex, active, palette }: LightProps) {
  const light = useRef<SpotLight>(null);
  const assigned = useRef(-1);
  const target = useMemo(() => new Object3D(), []);
  const lit = stop?.type === "exhibit";
  const x = lit ? stop.side * corridor.exhibitOffset : 0;
  const z = stop?.z ?? 0;

  useFrame((_, delta) => {
    if (!light.current) return;
    if (assigned.current !== stopIndex) {
      assigned.current = stopIndex;
      light.current.intensity = 0;
    }
    const goal = (!lit ? 0 : active ? spot.active : spot.idle) * stage.dim;
    light.current.intensity = MathUtils.damp(light.current.intensity, goal, spot.damping, delta);
  });

  return (
    <>
      <primitive object={target} position={[x, exhibit.objectHeight, z]} />
      <spotLight
        ref={light}
        position={[x, top, z]}
        target={target}
        color={palette.spot}
        angle={spot.angle}
        penumbra={spot.penumbra}
        distance={spot.distance}
        decay={spot.decay}
        intensity={0}
      />
    </>
  );
}

export function LightPool({ stops, palette }: { stops: Stop[]; palette: MuseumPalette }) {
  const { index, near } = useMuseum();
  return Array.from({ length: size }, (_, slot) => {
    const stopIndex = stopForSlot(slot, index);
    const stop = stops[stopIndex];
    return (
      <PoolLight
        key={slot}
        stop={stop}
        stopIndex={stopIndex}
        active={stop?.type === "exhibit" && stop.exhibit.slug === near}
        palette={palette}
      />
    );
  });
}
