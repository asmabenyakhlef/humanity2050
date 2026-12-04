"use client";

import { useTexture } from "@react-three/drei";
import { Suspense, useCallback, useEffect, useMemo } from "react";
import { MeshStandardMaterial, SRGBColorSpace, type Material } from "three";
import { corridor, lobby } from "@/config/museum";
import { hanging, lobbyPaintings, paintings, type Painting } from "@/config/paintings";
import { lobbyBack, wallStart, withinRadius, type Stop } from "@/lib/corridor";
import type { Locale } from "@/lib/i18n";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";
import { useCanvasTexture } from "../useCanvasTexture";

type Frames = { gilt: Material; black: Material };
type Common = { lang: Locale; palette: MuseumPalette; frames: Frames; lamp: Material };

function PaintedCanvas({ slug, width, height }: { slug: string; width: number; height: number }) {
  const map = useTexture(`/art/${slug}.jpg`, (t) => {
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
  });
  return (
    <mesh position={[0, 0, hanging.depth / 2 + 0.002]}>
      <planeGeometry args={[width, height]} />
      <meshStandardMaterial map={map} roughness={0.75} />
    </mesh>
  );
}

function Caption({ painting, lang, palette }: { painting: Painting; lang: Locale; palette: MuseumPalette }) {
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      ctx.fillStyle = palette.pedestal;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = palette.trim;
      ctx.font = `400 34px ${palette.fonts.display}`;
      ctx.fillText(painting.title[lang], 20, h * 0.42, w - 40);
      ctx.font = `400 22px ${palette.fonts.mono}`;
      ctx.fillText(`${painting.artist} · ${painting.year}`, 20, h * 0.78, w - 40);
    },
    [painting, lang, palette],
  );
  const texture = useCanvasTexture(512, Math.round((512 * hanging.caption.height) / hanging.caption.width), draw);
  return (
    <mesh>
      <planeGeometry args={[hanging.caption.width, hanging.caption.height]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

/** A framed canvas, its picture light and its caption, hung with its center at the origin, facing +z. */
function Framed({ painting, height, lang, palette, frames, lamp }: { painting: Painting; height: number } & Common) {
  const [pw, ph] = painting.size;
  const width = Math.min((height * pw) / ph, hanging.maxWidth * (height / hanging.height));
  const h = (width * ph) / pw;
  const f = hanging.frame;
  return (
    <group>
      <mesh material={frames[painting.frame]}>
        <boxGeometry args={[width + f * 2, h + f * 2, hanging.depth]} />
      </mesh>
      <Suspense fallback={null}>
        <PaintedCanvas slug={painting.slug} width={width} height={h} />
      </Suspense>
      <mesh position={[0, h / 2 + f + 0.12, 0.12]} material={lamp}>
        <boxGeometry args={[Math.min(width * 0.6, 0.9), 0.03, 0.05]} />
      </mesh>
      <group position={[width / 2 + f + hanging.caption.gap + hanging.caption.width / 2, -h / 2 + 0.25, 0.01]}>
        <Caption painting={painting} lang={lang} palette={palette} />
      </group>
    </group>
  );
}

export function useFrames(palette: MuseumPalette, materials: MuseumMaterials): Frames {
  const gilt = useMemo(() => new MeshStandardMaterial({ color: palette.artifact, metalness: 0.85, roughness: 0.38 }), [palette.artifact]);
  useEffect(() => () => gilt.dispose(), [gilt]);
  return { gilt, black: materials.trim };
}

type Props = { stops: Stop[]; index: number; materials: MuseumMaterials } & Omit<Common, "frames" | "lamp">;

/** One painting on the wall facing each exhibit, and two large canvases in the entrance hall. */
export function Paintings({ stops, index, lang, palette, materials }: Props) {
  const frames = useFrames(palette, materials);
  const half = corridor.width / 2;
  const lobbyCenter = (wallStart(stops) + lobbyBack(stops)) / 2;
  const common = { lang, palette, frames, lamp: materials.lampPast };
  return (
    <>
      {stops.map((stop, i) => {
        const painting = paintings[i % paintings.length];
        if (stop.type !== "exhibit" || !painting || !withinRadius(i, index, corridor.renderRadius)) return null;
        const wall = -stop.side;
        return (
          <group key={stop.exhibit.slug} position={[wall * (half - hanging.depth / 2), hanging.center, stop.z]} rotation={[0, (-wall * Math.PI) / 2, 0]}>
            <Framed painting={painting} height={hanging.height} {...common} />
          </group>
        );
      })}
      {index <= corridor.renderRadius &&
        lobbyPaintings.map((painting, i) => {
          const wall = i === 0 ? -1 : 1;
          return (
            <group key={painting.slug} position={[wall * (lobby.width / 2 - hanging.depth / 2), hanging.lobbyHeight, lobbyCenter + 1.5]} rotation={[0, (-wall * Math.PI) / 2, 0]}>
              <Framed painting={painting} height={2.3} {...common} />
            </group>
          );
        })}
    </>
  );
}
