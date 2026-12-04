"use client";

import { useMemo } from "react";
import { corridor, lobby } from "@/config/museum";
import { lobbyBack, wallStart, type Stop } from "@/lib/corridor";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";
import type { Tier } from "../quality";
import type { Surfaces } from "../surfaces";
import { useCanvasTexture, type Draw } from "../useCanvasTexture";
import { StoneFloor, useCeilingLight, useTiled } from "./Corridor";

export type LobbySigns = { title: string; subtitle: string; gallery: string; years: string; future: string; futureHint: string };

type Props = { stops: Stop[]; signs: LobbySigns; tier: Tier; palette: MuseumPalette; materials: MuseumMaterials; surfaces: Surfaces };

const { width, depth, height, doors, desk, bench, benches } = lobby;
const half = width / 2;
const gallery = corridor.width / 2;
const returns = half - gallery;
const lintel = height - corridor.height;
const doorSide = (half - doors.width / 2) / 2;

function Sign({ size, draw }: { size: [number, number]; draw: Draw }) {
  const texture = useCanvasTexture(1024, Math.round((1024 * size[1]) / size[0]), draw);
  return (
    <mesh>
      <planeGeometry args={size} />
      <meshBasicMaterial map={texture} transparent toneMapped={false} />
    </mesh>
  );
}

type Line = { text: string; font: string; color: string; y: number };

function textDraw(lines: Line[], align: CanvasTextAlign = "left"): Draw {
  return (ctx, w, h) => {
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    for (const line of lines) {
      ctx.fillStyle = line.color;
      ctx.font = line.font;
      ctx.fillText(line.text, align === "center" ? w / 2 : 8, h * line.y);
    }
  };
}

export function Lobby({ stops, signs, tier, palette, materials, surfaces }: Props) {
  const front = wallStart(stops);
  const back = lobbyBack(stops);
  const center = (front + back) / 2;
  const skylight = useCeilingLight(palette);
  const plaster = useTiled(surfaces.plaster, depth / 5, 1);
  const { display, mono } = palette.fonts;
  const title = useMemo(
    () =>
      textDraw(
        [
          { text: signs.title, font: `200 108px ${display}`, color: palette.trim, y: 0.4 },
          { text: signs.subtitle.toUpperCase(), font: `400 30px ${mono}`, color: palette.trim, y: 0.82 },
        ],
        "center",
      ),
    [signs.title, signs.subtitle, display, mono, palette.trim],
  );
  const galleryText = useMemo(
    () =>
      textDraw([
        { text: signs.gallery.toUpperCase(), font: `400 44px ${mono}`, color: palette.trim, y: 0.3 },
        { text: signs.years, font: `200 110px ${display}`, color: palette.past, y: 0.7 },
      ]),
    [signs.gallery, signs.years, display, mono, palette.trim, palette.past],
  );
  const futureText = useMemo(
    () =>
      textDraw([
        { text: signs.future, font: `300 120px ${display}`, color: palette.trim, y: 0.38 },
        { text: signs.futureHint.toUpperCase(), font: `400 40px ${mono}`, color: palette.trim, y: 0.78 },
      ]),
    [signs.future, signs.futureHint, display, mono, palette.trim],
  );

  return (
    <group>
      <mesh position={[0, 0, center]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width, depth]} />
        <StoneFloor width={width} length={depth} tier={tier} palette={palette} surfaces={surfaces} />
      </mesh>
      <mesh position={[0, height, center]} rotation={[Math.PI / 2, 0, 0]} material={materials.ceiling}>
        <planeGeometry args={[width, depth]} />
      </mesh>
      <mesh position={[0, height - 0.02, center]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width * 0.5, depth * 0.55]} />
        <meshBasicMaterial ref={skylight} toneMapped={false} />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * half, height / 2, center]} rotation={[0, -s * (Math.PI / 2), 0]}>
            <planeGeometry args={[depth, height]} />
            <meshStandardMaterial map={plaster} roughness={0.94} />
          </mesh>
          <mesh position={[s * (half - 0.015), corridor.baseboard / 2, center]} material={materials.trim}>
            <boxGeometry args={[0.03, corridor.baseboard, depth]} />
          </mesh>
          <mesh position={[s * (gallery + returns / 2), height / 2, front]} material={materials.wall}>
            <boxGeometry args={[returns, height, 0.4]} />
          </mesh>
          <mesh position={[s * (doors.width / 2 + doorSide), height / 2, back]} material={materials.wall}>
            <boxGeometry args={[doorSide * 2, height, 0.4]} />
          </mesh>
          <mesh position={[s * (doors.width / 2 + 0.06), doors.height / 2, back]} material={materials.trim}>
            <boxGeometry args={[0.12, doors.height, 0.5]} />
          </mesh>
          <mesh position={[s * doors.width * 0.25, doors.height / 2, back]} material={materials.glass}>
            <boxGeometry args={[doors.width / 2 - 0.04, doors.height, 0.04]} />
          </mesh>
          <mesh position={[benches[s === -1 ? 0 : 1] ?? 0, bench.height / 2, center - 1]} material={materials.pedestal}>
            <boxGeometry args={[bench.width, bench.height, bench.length]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, corridor.height + lintel / 2, front]} material={materials.wall}>
        <boxGeometry args={[corridor.width, lintel, 0.4]} />
      </mesh>
      <mesh position={[0, (height + doors.height) / 2, back]} material={materials.wall}>
        <boxGeometry args={[doors.width, height - doors.height, 0.4]} />
      </mesh>
      <mesh position={[0, doors.height + 0.06, back]} material={materials.trim}>
        <boxGeometry args={[doors.width + 0.24, 0.12, 0.5]} />
      </mesh>
      <mesh position={[0, height / 2, back + 4]}>
        <planeGeometry args={[width * 2, height * 2]} />
        <meshBasicMaterial color={palette.present} toneMapped={false} />
      </mesh>
      <group position={[desk.x, 0, front + depth * desk.z]}>
        <mesh position={[0, desk.height / 2, 0]} material={materials.trim}>
          <boxGeometry args={[desk.width, desk.height, desk.length]} />
        </mesh>
        <mesh position={[0, desk.height + 0.02, 0]} material={materials.pedestal}>
          <boxGeometry args={[desk.width + 0.1, 0.04, desk.length + 0.1]} />
        </mesh>
      </group>
      <group position={[-(gallery + returns / 2), lobby.title.sign + 1.6, front + 0.21]}>
        <Sign size={[3.4, 0.9]} draw={galleryText} />
      </group>
      <group position={[gallery + returns / 2, lobby.title.sign + 1.6, front + 0.21]}>
        <Sign size={[3.4, 0.9]} draw={futureText} />
      </group>
      <group position={[0, corridor.height + lintel / 2, front + 0.21]}>
        <Sign size={[6, lintel * 0.8]} draw={title} />
      </group>
    </group>
  );
}
