"use client";

import { Instance, Instances } from "@react-three/drei";
import { useCallback, useEffect, useMemo } from "react";
import { BackSide, BoxGeometry, type BufferGeometry } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { street } from "@/config/story";
import type { StreetLayout } from "@/lib/street";
import type { MuseumPalette } from "../palette";
import type { Surfaces } from "../surfaces";
import { useCanvasTexture } from "../useCanvasTexture";
import { useTiled } from "../parts/Corridor";

const random = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const { buildings, windows } = street;
/** One repeat of the window texture covers this many meters. */
const tile = { width: windows.columns * windows.cell.width, height: windows.rows * windows.cell.height };
const sky = 180;

/** Windows of the buildings across the street: color (glass and wall) or light only (lit panes, shopfronts). */
function windowDraw(palette: MuseumPalette, lightOnly: boolean) {
  return (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.fillStyle = lightOnly ? "#000" : palette.haze;
    ctx.fillRect(0, 0, w, h);
    const cw = w / windows.columns;
    const ch = h / windows.rows;
    for (let row = 0; row < windows.rows; row++) {
      const shop = row === windows.rows - 1;
      for (let col = 0; col < windows.columns; col++) {
        const lit = shop ? col % 4 !== 3 : random(row * 31 + col * 7) < windows.lit;
        const warmth = 0.55 + random(row * 13 + col * 3) * 0.45;
        ctx.globalAlpha = lit ? warmth : 1;
        ctx.fillStyle = lit ? palette.window : lightOnly ? "#000" : palette.sky;
        const [x, y, ww, wh] = shop ? [col * cw + 3, row * ch + ch * 0.3, cw - 6, ch * 0.62] : [col * cw + cw * 0.27, row * ch + ch * 0.22, cw * 0.46, ch * 0.5];
        if (lit && !shop && random(row * 5 + col * 11) < 0.2) ctx.fillStyle = palette.future;
        ctx.fillRect(x, y, ww, wh);
        ctx.globalAlpha = 1;
        ctx.fillStyle = lightOnly ? "#000" : palette.haze;
        ctx.fillRect(x + ww / 2 - 1.5, y, 3, wh);
        ctx.fillRect(x, y + wh * 0.38, ww, 3);
      }
    }
    ctx.globalAlpha = 1;
  };
}

/** The buildings across the street, merged into one mesh; their UVs are in meters so windows keep their size. */
function useBlocks(l: StreetLayout) {
  const geometry = useMemo(() => {
    const parts: BufferGeometry[] = [];
    let x = -l.half;
    for (let i = 0; x < l.half; i++) {
      const width = buildings.width.min + random(i + 1) * (buildings.width.max - buildings.width.min);
      const height = buildings.height.min + random(i + 50) * (buildings.height.max - buildings.height.min);
      const box = new BoxGeometry(width, height, buildings.depth);
      const uv = box.getAttribute("uv");
      const shift = Math.floor(random(i + 90) * windows.columns) / windows.columns;
      for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * (width / tile.width) + shift, uv.getY(k) * (height / tile.height));
      const setback = random(i + 130) * buildings.setback;
      parts.push(box.translate(x + width / 2, height / 2, l.front - setback - buildings.depth / 2));
      x += width + buildings.gap;
    }
    const merged = mergeGeometries(parts);
    parts.forEach((p) => p.dispose());
    return merged;
  }, [l]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return geometry;
}

function Buildings({ layout, palette }: { layout: StreetLayout; palette: MuseumPalette }) {
  const geometry = useBlocks(layout);
  const colorDraw = useMemo(() => windowDraw(palette, false), [palette]);
  const lightDraw = useMemo(() => windowDraw(palette, true), [palette]);
  const map = useCanvasTexture(512, 1024, colorDraw, true);
  const glow = useCanvasTexture(512, 1024, lightDraw, true);
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial map={map} emissiveMap={glow} emissive={palette.text} emissiveIntensity={windows.glow} roughness={0.85} />
    </mesh>
  );
}

function Sky({ layout, palette }: { layout: StreetLayout; palette: MuseumPalette }) {
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      const g = ctx.createLinearGradient(0, 0, 0, h / 2);
      g.addColorStop(0, palette.void);
      g.addColorStop(0.55, palette.sky);
      g.addColorStop(1, palette.haze);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h / 2);
      ctx.fillStyle = palette.haze;
      ctx.fillRect(0, h / 2, w, h / 2);
      ctx.fillStyle = palette.text;
      for (let i = 0; i < 160; i++) {
        ctx.globalAlpha = 0.25 + random(i + 7) * 0.6;
        ctx.fillRect(random(i) * w, random(i + 3) * h * 0.3, 1.2, 1.2);
      }
      ctx.globalAlpha = 1;
    },
    [palette],
  );
  const texture = useCanvasTexture(1024, 512, draw);
  const { moon } = street;
  return (
    <group position={[0, 0, layout.face]}>
      <mesh renderOrder={-1}>
        <sphereGeometry args={[sky, 32, 16]} />
        <meshBasicMaterial map={texture} side={BackSide} fog={false} depthWrite={false} />
      </mesh>
      <mesh position={[moon.x, moon.y, moon.z]}>
        <sphereGeometry args={[moon.radius, 24, 16]} />
        <meshBasicMaterial color={palette.present} fog={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Ground, buildings and sky: the city outside the museum at nightfall. */
export function City({ layout, palette, surfaces }: { layout: StreetLayout; palette: MuseumPalette; surfaces: Surfaces }) {
  const { face, curb, farCurb, front, half } = layout;
  const pavement = useTiled(surfaces.stone, street.length / 3, street.pavement / 3);
  const farPavement = useTiled(surfaces.stone, street.length / 3, street.farPavement / 3);
  const road = (curb + farCurb) / 2;
  const dashes = useMemo(() => Array.from({ length: Math.floor(street.length / 6) }, (_, i) => -half + 3 + i * 6), [half]);
  return (
    <group>
      <mesh position={[0, 0, (face + curb) / 2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[street.length, face - curb]} />
        <meshStandardMaterial map={pavement} color={palette.stone} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0, (farCurb + front) / 2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[street.length, farCurb - front]} />
        <meshStandardMaterial map={farPavement} color={palette.stone} roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.12, road]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[street.length, curb - farCurb]} />
        <meshStandardMaterial color={palette.asphalt} roughness={0.5} />
      </mesh>
      {[curb, farCurb].map((z, i) => (
        <mesh key={z} position={[0, -0.06, z + (i === 0 ? 0.12 : -0.12)]}>
          <boxGeometry args={[street.length, 0.12, 0.24]} />
          <meshStandardMaterial color={palette.stone} roughness={0.8} />
        </mesh>
      ))}
      <Instances limit={dashes.length}>
        <planeGeometry args={[2.6, 0.14]} />
        <meshStandardMaterial color={palette.muted} roughness={0.7} />
        {dashes.map((x) => (
          <Instance key={x} position={[x, -0.115, road]} rotation={[-Math.PI / 2, 0, 0]} />
        ))}
      </Instances>
      <Buildings layout={layout} palette={palette} />
      <Sky layout={layout} palette={palette} />
    </group>
  );
}
