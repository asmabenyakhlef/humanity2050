"use client";

import { useCallback, useMemo } from "react";
import { corridor, floor } from "@/config/museum";
import type { Stop } from "@/lib/corridor";
import { rulerMarks } from "@/lib/corridor";
import { PRESENT_YEAR } from "@/lib/timeline";
import type { MuseumPalette } from "../palette";
import { useCanvasTexture } from "../useCanvasTexture";

const { ruler } = floor;

function YearMark({ year, z, color, font }: { year: number; z: number; color: string; font: string }) {
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      ctx.fillStyle = color;
      ctx.font = `400 120px ${font}`;
      ctx.textBaseline = "middle";
      ctx.fillText(String(year), 0, h / 2);
    },
    [year, color, font],
  );
  const texture = useCanvasTexture(512, Math.round(512 * (ruler.labelHeight / ruler.labelWidth)), draw);

  return (
    <group position={[0, 0.004, z]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh>
        <planeGeometry args={[ruler.tickWidth, ruler.tickDepth]} />
        <meshBasicMaterial color={color} transparent opacity={ruler.opacity} toneMapped={false} />
      </mesh>
      <mesh position={[ruler.labelOffset, 0, 0]}>
        <planeGeometry args={[ruler.labelWidth, ruler.labelHeight]} />
        <meshBasicMaterial map={texture} transparent opacity={ruler.opacity} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

export function Ruler({ stops, index, palette }: { stops: Stop[]; index: number; palette: MuseumPalette }) {
  const marks = useMemo(() => rulerMarks(stops), [stops]);
  const center = stops[index]?.z ?? 0;
  const reach = corridor.renderRadius * corridor.spacing;
  return marks.filter(({ z }) => Math.abs(z - center) <= reach).map(({ year, z }) => (
    <YearMark key={year} year={year} z={z} color={year <= PRESENT_YEAR ? palette.past : palette.future} font={palette.fonts.mono} />
  ));
}
