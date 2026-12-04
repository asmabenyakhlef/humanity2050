"use client";

import { Instance, Instances } from "@react-three/drei";
import { useCallback, useMemo } from "react";
import { door } from "@/config/museum";
import { street } from "@/config/story";
import type { StreetLayout } from "@/lib/street";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";
import type { Surfaces } from "../surfaces";
import { useCanvasTexture } from "../useCanvasTexture";
import { useTiled } from "../parts/Corridor";

const { facade } = street;
const hole = { half: door.width / 2 + door.surround, top: door.height + door.surround };
const canopy = { width: 4.2, depth: 1.5, y: 3.4 };
const sign = { width: 7.5, height: 1.1, y: 5.2 };

type Props = { layout: StreetLayout; title: string; subtitle: string; palette: MuseumPalette; materials: MuseumMaterials; surfaces: Surfaces };

/** The museum seen from the street: a stone front with tall lit windows, its name, and a canopy over the exit. */
export function Facade({ layout, title, subtitle, palette, materials, surfaces }: Props) {
  const { half, face } = layout;
  const z = face - facade.depth / 2;
  const side = half - hole.half;
  const stone = useTiled(surfaces.plaster, side / 4, facade.height / 4);
  const windows = useMemo(() => {
    const xs: number[] = [];
    for (let x = 6; x < half - 3; x += 6) xs.push(-x, x);
    return xs;
  }, [half]);
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = palette.window;
      ctx.font = `200 ${Math.round(h * 0.5)}px ${palette.fonts.display}`;
      ctx.letterSpacing = `${Math.round(h * 0.08)}px`;
      ctx.fillText(title, w / 2, h * 0.36, w * 0.96);
      ctx.font = `400 ${Math.round(h * 0.17)}px ${palette.fonts.mono}`;
      ctx.letterSpacing = `${Math.round(h * 0.04)}px`;
      ctx.fillText(subtitle.toUpperCase(), w / 2, h * 0.82, w * 0.9);
    },
    [title, subtitle, palette],
  );
  const name = useCanvasTexture(1024, Math.round((1024 * sign.height) / sign.width), draw);

  return (
    <group>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (hole.half + side / 2), facade.height / 2, z]}>
          <boxGeometry args={[side, facade.height, facade.depth]} />
          <meshStandardMaterial map={stone} color={palette.stone} roughness={0.92} />
        </mesh>
      ))}
      <mesh position={[0, (facade.height + hole.top) / 2, z]}>
        <boxGeometry args={[hole.half * 2, facade.height - hole.top, facade.depth]} />
        <meshStandardMaterial color={palette.stone} roughness={0.92} />
      </mesh>
      <mesh position={[0, facade.height - 0.3, face - facade.depth - 0.2]} material={materials.trim}>
        <boxGeometry args={[half * 2, 0.6, 0.4]} />
      </mesh>
      <mesh position={[0, 0.3, face - facade.depth - 0.05]} material={materials.trim}>
        <boxGeometry args={[half * 2, 0.6, 0.1]} />
      </mesh>
      <Instances limit={windows.length}>
        <planeGeometry args={[2.2, 5]} />
        <meshStandardMaterial color={palette.sky} emissive={palette.window} emissiveIntensity={0.5} roughness={0.15} metalness={0.4} />
        {windows.map((x) => (
          <Instance key={x} position={[x, 6.4, face - facade.depth - 0.01]} rotation={[0, Math.PI, 0]} />
        ))}
      </Instances>
      <mesh position={[0, canopy.y, face - facade.depth - canopy.depth / 2]} material={materials.trim}>
        <boxGeometry args={[canopy.width, 0.12, canopy.depth]} />
      </mesh>
      <mesh position={[0, canopy.y - 0.065, face - facade.depth - canopy.depth / 2]} rotation={[Math.PI / 2, 0, 0]} material={materials.lampPast}>
        <planeGeometry args={[canopy.width - 0.4, 0.08]} />
      </mesh>
      <mesh position={[0, sign.y, face - facade.depth - 0.02]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[sign.width, sign.height]} />
        <meshBasicMaterial map={name} transparent toneMapped={false} />
      </mesh>
    </group>
  );
}
