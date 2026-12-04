"use client";

import { MeshReflectorMaterial } from "@react-three/drei";
import { corridor, floor } from "@/config/museum";
import { doorZ, wallStart, withinRadius, type Stop } from "@/lib/corridor";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";
import type { Tier } from "../quality";

type Props = { stops: Stop[]; index: number; tier: Tier; palette: MuseumPalette; materials: MuseumMaterials };

const half = corridor.width / 2;

function Segment({ z, length, materials }: { z: number; length: number; materials: MuseumMaterials }) {
  return (
    <group position={[0, 0, z]}>
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * half, corridor.height / 2, 0]} rotation={[0, -side * (Math.PI / 2), 0]} material={materials.wall}>
            <planeGeometry args={[length, corridor.height]} />
          </mesh>
          <mesh position={[side * (half - 0.01), corridor.stripHeight / 2, 0]} rotation={[0, -side * (Math.PI / 2), 0]} material={materials.stripPast}>
            <planeGeometry args={[length, corridor.stripHeight]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, corridor.height, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.wall}>
        <planeGeometry args={[corridor.width, length]} />
      </mesh>
    </group>
  );
}

export function Corridor({ stops, index, tier, palette, materials }: Props) {
  const start = wallStart(stops);
  const door = doorZ(stops);
  const end = door - corridor.endMargin;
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
        const to = stop.type === "door" ? door : stop.z - corridor.spacing / 2;
        return <Segment key={i} z={(from + to) / 2} length={from - to} materials={materials} />;
      })}
    </>
  );
}
