"use client";

import { MeshReflectorMaterial } from "@react-three/drei";
import { corridor, floor, stars } from "@/config/museum";
import { wallOpacity, withinRadius, type Stop } from "@/lib/corridor";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";
import type { Tier } from "../quality";
import { Starfield } from "./Starfield";

type Props = { stops: Stop[]; index: number; tier: Tier; palette: MuseumPalette; materials: MuseumMaterials };

const half = corridor.width / 2;

function Segment({ z, length, opacity, future, palette, materials }: { z: number; length: number; opacity: number; future: boolean; palette: MuseumPalette; materials: MuseumMaterials }) {
  const material =
    opacity < 1 ? <meshStandardMaterial color={palette.wall} roughness={0.92} transparent opacity={opacity} depthWrite={false} /> : null;
  const strip = future ? materials.stripFuture : materials.stripPast;
  return (
    <group position={[0, 0, z]}>
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * half, corridor.height / 2, 0]} rotation={[0, -side * (Math.PI / 2), 0]} material={material ? undefined : materials.wall}>
            <planeGeometry args={[length, corridor.height]} />
            {material}
          </mesh>
          <mesh position={[side * (half - 0.01), corridor.stripHeight / 2, 0]} rotation={[0, -side * (Math.PI / 2), 0]} material={strip}>
            <planeGeometry args={[length, corridor.stripHeight]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, corridor.height, 0]} rotation={[Math.PI / 2, 0, 0]} material={material ? undefined : materials.wall}>
        <planeGeometry args={[corridor.width, length]} />
        {material}
      </mesh>
    </group>
  );
}

export function Corridor({ stops, index, tier, palette, materials }: Props) {
  const first = stops[0]?.z ?? 0;
  const last = stops.at(-1)?.z ?? 0;
  const start = first + corridor.startMargin;
  const end = last - corridor.endMargin;
  const { reflector } = floor;

  return (
    <>
      <mesh position={[0, 0, (start + end) / 2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[corridor.width, start - end]} />
        {tier === "high" ? (
          <MeshReflectorMaterial
            color={palette.floor}
            resolution={reflector.resolution}
            blur={[reflector.blurX, reflector.blurY]}
            mixBlur={reflector.mixBlur}
            mixStrength={reflector.mixStrength}
            roughness={reflector.roughness}
            metalness={reflector.metalness}
            depthScale={reflector.depthScale}
            minDepthThreshold={reflector.minDepthThreshold}
            maxDepthThreshold={reflector.maxDepthThreshold}
            mirror={0}
          />
        ) : (
          <meshStandardMaterial color={palette.floor} roughness={0.35} metalness={0.3} />
        )}
      </mesh>
      <mesh position={[0, corridor.height / 2, start]} rotation={[0, Math.PI, 0]} material={materials.wall}>
        <planeGeometry args={[corridor.width, corridor.height]} />
      </mesh>
      {stops.map((stop, i) => {
        if (!withinRadius(i, index, corridor.renderRadius)) return null;
        const from = i === 0 ? start : stop.z + corridor.spacing / 2;
        const to = i === stops.length - 1 ? end : stop.z - corridor.spacing / 2;
        const future = stop.type === "exhibit" && stop.exhibit.kind === "speculative";
        return (
          <Segment
            key={i}
            z={(from + to) / 2}
            length={from - to}
            opacity={wallOpacity(stops, i)}
            future={future}
            palette={palette}
            materials={materials}
          />
        );
      })}
      <Starfield count={stars[tier]} color={palette.text} />
    </>
  );
}
