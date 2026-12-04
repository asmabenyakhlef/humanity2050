"use client";

import { useCallback } from "react";
import { corridor, door } from "@/config/museum";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";
import { useCanvasTexture } from "../useCanvasTexture";
import { Lit } from "./Lit";

type Props = { z: number; year: string; here: string; palette: MuseumPalette; materials: MuseumMaterials };

const side = corridor.width / 2 - door.width / 2;
const lintel = corridor.height - door.height;
const { depth } = door;
const plate = { width: 2.8, height: 0.7 };

export function Door({ z, year, here, palette, materials }: Props) {
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      const big = `200 120px ${palette.fonts.display}`;
      const small = `400 44px ${palette.fonts.mono}`;
      const label = `${year} — `;
      const caption = here.toUpperCase();
      ctx.font = big;
      const labelWidth = ctx.measureText(label).width;
      ctx.font = small;
      const start = (w - labelWidth - ctx.measureText(caption).width) / 2;
      ctx.textBaseline = "middle";
      ctx.fillStyle = palette.present;
      ctx.font = big;
      ctx.fillText(label, start, h / 2);
      ctx.font = small;
      ctx.fillText(caption, start + labelWidth, h / 2 + 8);
    },
    [year, here, palette],
  );
  const texture = useCanvasTexture(1024, 256, draw);

  return (
    <group position={[0, 0, z]}>
      <Lit>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * (door.width / 2 + side / 2), corridor.height / 2, 0]} material={materials.wall}>
            <boxGeometry args={[side, corridor.height, depth]} />
          </mesh>
        ))}
        <mesh position={[0, door.height + lintel / 2, 0]} material={materials.wall}>
          <boxGeometry args={[door.width, lintel, depth]} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * (door.width / 2 - door.frame / 2), door.height / 2, 0]} material={materials.doorFrame}>
            <boxGeometry args={[door.frame, door.height, depth + 0.04]} />
          </mesh>
        ))}
        <mesh position={[0, door.height - door.frame / 2, 0]} material={materials.doorFrame}>
          <boxGeometry args={[door.width, door.frame, depth + 0.04]} />
        </mesh>
        <mesh position={[0, door.plateY, depth / 2 + 0.01]}>
          <planeGeometry args={[plate.width, plate.height]} />
          <meshBasicMaterial map={texture} transparent toneMapped={false} />
        </mesh>
      </Lit>
      <pointLight position={[0, door.height * 0.6, 0.6]} color={palette.present} intensity={door.light} distance={8} />
    </group>
  );
}
