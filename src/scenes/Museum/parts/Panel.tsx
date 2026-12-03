"use client";

import { useCallback } from "react";
import type { Material } from "three";
import { exhibit } from "@/config/museum";
import type { MuseumPalette } from "../palette";
import { useCanvasTexture, wrapLines } from "../useCanvasTexture";

type Props = {
  year: string;
  title: string;
  kindLabel: string;
  speculative: boolean;
  accent: string;
  palette: MuseumPalette;
  frame: Material;
};

const { panel } = exhibit;
const resolution = 640;

export function Panel({ year, title, kindLabel, speculative, accent, palette, frame }: Props) {
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      ctx.fillStyle = palette.panel;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4;
      ctx.setLineDash(speculative ? [18, 12] : []);
      ctx.beginPath();
      ctx.moveTo(72, 72);
      ctx.lineTo(72, h - 72);
      ctx.stroke();
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = accent;
      ctx.font = `400 30px ${palette.fonts.mono}`;
      ctx.fillText(kindLabel.toUpperCase(), 112, 112);
      ctx.font = `200 150px ${palette.fonts.display}`;
      ctx.fillText(year, 104, 270);
      ctx.fillStyle = palette.text;
      ctx.font = `300 52px ${palette.fonts.display}`;
      wrapLines(ctx, title, w - 200)
        .slice(0, 4)
        .forEach((line, i) => ctx.fillText(line, 112, 360 + i * 64));
    },
    [year, title, kindLabel, speculative, accent, palette],
  );
  const texture = useCanvasTexture(Math.round(resolution * (panel.width / panel.height)), resolution, draw);

  return (
    <group>
      <mesh position={[0, 0, -0.02]} material={frame}>
        <boxGeometry args={[panel.width + panel.frame * 2, panel.height + panel.frame * 2, 0.03]} />
      </mesh>
      <mesh>
        <planeGeometry args={[panel.width, panel.height]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}
