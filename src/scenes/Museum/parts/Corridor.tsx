"use client";

import { Instance, Instances, MeshReflectorMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Color, type MeshBasicMaterial, type Texture } from "three";
import { corridor, floor, lighting } from "@/config/museum";
import { doorZ, wallStart, type Stop } from "@/lib/corridor";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";
import type { Tier } from "../quality";
import { stage } from "../stage";
import type { Surfaces } from "../surfaces";

type Props = { stops: Stop[]; tier: Tier; palette: MuseumPalette; materials: MuseumMaterials; surfaces: Surfaces };

const half = corridor.width / 2;
const { height, pilaster, beam, lightStrip, baseboard, spacing } = corridor;

/** A copy of a repeating texture with its own tiling (the image is shared). */
export function useTiled(texture: Texture, x: number, y: number) {
  const tiled = useMemo(() => {
    const copy = texture.clone();
    copy.repeat.set(x, y);
    copy.needsUpdate = true;
    return copy;
  }, [texture, x, y]);
  useEffect(() => () => tiled.dispose(), [tiled]);
  return tiled;
}

/** Ceiling light material that follows the museum light level (stage.dim). */
export function useCeilingLight(palette: MuseumPalette) {
  const material = useRef<MeshBasicMaterial>(null);
  const base = useMemo(() => new Color(palette.present), [palette.present]);
  useFrame(() => material.current?.color.copy(base).multiplyScalar(lighting.ceiling * Math.max(stage.dim, 0.04)));
  return material;
}

type FloorProps = { width: number; length: number; reflect?: boolean } & Pick<Props, "tier" | "palette" | "surfaces">;

/** Polished stone; only one floor reflects (the gallery), since each reflector renders the scene again. */
export function StoneFloor({ width, length, reflect = false, tier, palette, surfaces }: FloorProps) {
  const map = useTiled(surfaces.stone, width / floor.tile / 2, length / floor.tile / 2);
  const { reflector } = floor;
  if (tier === "low" || !reflect) return <meshStandardMaterial map={map} aoMap={surfaces.edges} roughness={0.32} metalness={0.12} />;
  return (
    <MeshReflectorMaterial
      map={map}
      aoMap={surfaces.edges}
      color={palette.present}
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
  );
}

/** The gallery: one long room from the lobby to the FUTURE door, divided into bays by pilasters and ceiling beams. */
export function Corridor({ stops, tier, palette, materials, surfaces }: Props) {
  const start = wallStart(stops);
  const door = doorZ(stops);
  const length = start - door;
  const mid = (start + door) / 2;
  const lastBay = (stops.at(-2)?.z ?? start) - spacing / 2;
  const bays = useMemo(() => {
    const lines: number[] = [];
    for (let z = start - spacing; z > door + spacing / 2; z -= spacing) lines.push(z);
    return lines;
  }, [start, door]);
  const strip = useCeilingLight(palette);
  const plaster = useTiled(surfaces.plaster, length / 5, 1);
  const litLength = start - lastBay;

  return (
    <group>
      <mesh position={[0, 0, mid]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[corridor.width, length]} />
        <StoneFloor width={corridor.width} length={length} reflect tier={tier} palette={palette} surfaces={surfaces} />
      </mesh>
      <mesh position={[0, height, mid]} rotation={[Math.PI / 2, 0, 0]} material={materials.ceiling}>
        <planeGeometry args={[corridor.width, length]} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * half, height / 2, mid]} rotation={[0, -side * (Math.PI / 2), 0]}>
            <planeGeometry args={[length, height]} />
            <meshStandardMaterial map={plaster} roughness={0.94} />
          </mesh>
          <mesh position={[side * (half - 0.015), baseboard / 2, mid]} material={materials.trim}>
            <boxGeometry args={[0.03, baseboard, length]} />
          </mesh>
        </group>
      ))}
      <Instances limit={2}>
        <boxGeometry args={[lightStrip.width, 0.02, litLength]} />
        <meshBasicMaterial ref={strip} toneMapped={false} />
        {[-1, 1].map((side) => (
          <Instance key={side} position={[side * lightStrip.inset, height - 0.01, (start + lastBay) / 2]} />
        ))}
      </Instances>
      <Instances limit={bays.length * 2} material={materials.wall}>
        <boxGeometry args={[pilaster.depth * 2, height, pilaster.width]} />
        {bays.flatMap((z) => [-1, 1].map((side) => <Instance key={`${z}${side}`} position={[side * half, height / 2, z]} />))}
      </Instances>
      <Instances limit={bays.length} material={materials.ceiling}>
        <boxGeometry args={[corridor.width, beam.depth, beam.width]} />
        {bays.map((z) => (
          <Instance key={z} position={[0, height - beam.depth / 2, z]} />
        ))}
      </Instances>
      <mesh position={[0, 0.003, (start + lastBay) / 2]} rotation={[-Math.PI / 2, 0, 0]} material={materials.inlayPast}>
        <planeGeometry args={[0.05, start - lastBay]} />
      </mesh>
      <mesh position={[0, 0.004, (lastBay + door) / 2]} rotation={[-Math.PI / 2, 0, 0]} material={materials.inlayFuture}>
        <planeGeometry args={[0.05, lastBay - door]} />
      </mesh>
    </group>
  );
}
