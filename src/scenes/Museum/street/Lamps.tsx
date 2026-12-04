"use client";

import { Instance, Instances } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useCallback, useMemo, useRef } from "react";
import { AdditiveBlending, Color, type MeshBasicMaterial, type PointLight } from "three";
import { street } from "@/config/story";
import type { StreetLayout } from "@/lib/street";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";
import { stage } from "../stage";
import { useCanvasTexture } from "../useCanvasTexture";

const { lamps } = street;

/** The two lamps nearest the museum door get real lights; the others glow and pool light on the pavement. */
export const litLamps = (layout: StreetLayout) => [...layout.lamps].sort((a, b) => Math.abs(a) - Math.abs(b)).slice(0, 2);

/**
 * Real lights, kept mounted while the museum is (the scene's light count must not change).
 * Off inside the museum: lights pass through walls, they would light the gallery.
 */
export function LampLights({ layout, palette }: { layout: StreetLayout; palette: MuseumPalette }) {
  const lights = useRef<(PointLight | null)[]>([]);
  useFrame(() => lights.current.forEach((l) => l && (l.intensity = lamps.intensity * stage.outside * stage.lamps)));
  return litLamps(layout).map((x, i) => (
    <pointLight
      key={x}
      ref={(l) => void (lights.current[i] = l)}
      position={[x, lamps.height - 0.3, layout.lampZ - lamps.arm]}
      color={palette.lamp}
      intensity={0}
      distance={lamps.distance}
      decay={1.6}
    />
  ));
}

/** Posts, lanterns and the warm pools under them. Lanterns and pools follow stage.lamps (they die when the ship comes). */
export function Lamps({ layout, palette, materials }: { layout: StreetLayout; palette: MuseumPalette; materials: MuseumMaterials }) {
  const head = useRef<MeshBasicMaterial>(null);
  const pool = useRef<MeshBasicMaterial>(null);
  const warm = useMemo(() => new Color(palette.lamp), [palette.lamp]);
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0, "rgba(255,255,255,0.55)");
      g.addColorStop(0.45, "rgba(255,255,255,0.18)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    },
    [],
  );
  const gradient = useCanvasTexture(128, 128, draw);
  const z = layout.lampZ;

  useFrame(() => {
    head.current?.color.copy(warm).multiplyScalar(0.08 + stage.lamps * 3.2);
    pool.current?.color.copy(warm).multiplyScalar(stage.lamps * 0.9);
  });

  return (
    <group>
      <Instances limit={layout.lamps.length} material={materials.trim}>
        <cylinderGeometry args={[0.07, 0.1, lamps.height, 10]} />
        {layout.lamps.map((x) => (
          <Instance key={x} position={[x, lamps.height / 2, z]} />
        ))}
      </Instances>
      <Instances limit={layout.lamps.length} material={materials.trim}>
        <boxGeometry args={[0.07, 0.07, lamps.arm]} />
        {layout.lamps.map((x) => (
          <Instance key={x} position={[x, lamps.height - 0.05, z - lamps.arm / 2]} />
        ))}
      </Instances>
      <Instances limit={layout.lamps.length}>
        <boxGeometry args={[0.32, 0.12, 0.5]} />
        <meshBasicMaterial ref={head} toneMapped={false} />
        {layout.lamps.map((x) => (
          <Instance key={x} position={[x, lamps.height - 0.16, z - lamps.arm]} />
        ))}
      </Instances>
      <Instances limit={layout.lamps.length}>
        <planeGeometry args={[lamps.pool, lamps.pool]} />
        <meshBasicMaterial ref={pool} map={gradient} transparent blending={AdditiveBlending} depthWrite={false} toneMapped={false} />
        {layout.lamps.map((x) => (
          <Instance key={x} position={[x, 0.015, z + 0.6]} rotation={[-Math.PI / 2, 0, 0]} />
        ))}
      </Instances>
    </group>
  );
}
