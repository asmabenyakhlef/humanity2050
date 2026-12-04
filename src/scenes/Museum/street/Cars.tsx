"use client";

import { Instance, Instances } from "@react-three/drei";
import { street } from "@/config/story";
import type { StreetLayout } from "@/lib/street";
import type { MuseumPalette } from "../palette";

const { car } = street;
const wheels = [-1, 1].flatMap((sx) => [-1, 1].map((sz) => [sx * (car.length / 2 - 0.75), car.wheel - 0.12, sz * (car.width / 2 - 0.05)] as const));

/** Parked cars along the near curb: simple, quiet shapes (body, cabin, wheels, tail lights). */
export function Cars({ layout, palette }: { layout: StreetLayout; palette: MuseumPalette }) {
  const base = car.wheel * 0.6 - 0.12;
  return (
    <group>
      {street.cars.map((c) => (
        <group key={c.x} position={[c.x, 0, layout.carZ]}>
          <mesh position={[0, base + car.height / 2, 0]}>
            <boxGeometry args={[car.length, car.height, car.width]} />
            <meshStandardMaterial color={street.carColors[c.color]} metalness={0.6} roughness={0.32} />
          </mesh>
          <mesh position={[-0.2, base + car.height + car.cabin / 2, 0]}>
            <boxGeometry args={[car.length * 0.52, car.cabin, car.width * 0.9]} />
            <meshStandardMaterial color={palette.void} metalness={0.9} roughness={0.12} />
          </mesh>
          <mesh position={[car.length / 2 + 0.01, base + car.height * 0.7, 0]}>
            <boxGeometry args={[0.02, 0.1, car.width * 0.85]} />
            <meshBasicMaterial color={street.tailLight} toneMapped={false} />
          </mesh>
        </group>
      ))}
      <Instances limit={street.cars.length * 4}>
        <cylinderGeometry args={[car.wheel, car.wheel, 0.24, 16]} />
        <meshStandardMaterial color={palette.void} roughness={0.9} />
        {street.cars.flatMap((c) =>
          wheels.map(([x, y, z]) => <Instance key={`${c.x}${x}${z}`} position={[c.x + x, y, layout.carZ + z]} rotation={[Math.PI / 2, 0, 0]} />),
        )}
      </Instances>
    </group>
  );
}
