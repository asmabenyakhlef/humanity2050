"use client";

import { useMemo, type Ref } from "react";
import { Color, Vector2, type Group } from "three";
import { ship } from "@/config/space";
import type { MuseumPalette } from "../palette";

const profile = [
  [0, -0.45],
  [0.35, -0.5],
  [0.85, -0.25],
  [1, 0],
  [0.85, 0.18],
  [0.45, 0.35],
  [0.25, 0.65],
  [0, 0.7],
] as const;

const lights = Array.from({ length: ship.lights }, (_, i) => (i / ship.lights) * Math.PI * 2);

export function Ship({ palette, ref }: { palette: MuseumPalette; ref: Ref<Group> }) {
  const points = useMemo(() => profile.map(([r, y]) => new Vector2(r * ship.radius, y * ship.thickness)), []);
  const glow = useMemo(() => new Color(palette.future).multiplyScalar(ship.glow), [palette.future]);
  const warm = useMemo(() => new Color(palette.present).multiplyScalar(ship.glow), [palette.present]);

  return (
    <group ref={ref} visible={false}>
      <mesh>
        <latheGeometry args={[points, 64]} />
        <meshStandardMaterial color={palette.panel} metalness={0.85} roughness={0.32} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[ship.ring, ship.ringTube, 12, 96]} />
        <meshBasicMaterial color={glow} toneMapped={false} />
      </mesh>
      <mesh position={[0, -ship.thickness * 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[ship.beamTop, 48]} />
        <meshBasicMaterial color={glow} toneMapped={false} />
      </mesh>
      {lights.map((angle, i) => (
        <mesh key={angle} position={[Math.cos(angle) * ship.radius * 0.8, -ship.thickness * 0.3, Math.sin(angle) * ship.radius * 0.8]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshBasicMaterial color={i % 3 === 0 ? warm : glow} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}
