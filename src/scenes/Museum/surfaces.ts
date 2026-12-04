"use client";

import { useEffect, useMemo } from "react";
import { CanvasTexture, Color, RepeatWrapping, SRGBColorSpace, type Texture } from "three";
import type { MuseumPalette } from "./palette";

/**
 * Procedural surface maps for the museum interior, drawn once on canvases (no downloads).
 * - plaster: walls, with a soft darkening near the floor and the ceiling (cheap ambient occlusion)
 * - stone: large polished floor slabs with thin joints and subtle mottling (repeats)
 * - edges: darkening along the floor's long edges, used as an aoMap (no repeat)
 */

const random = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function canvas(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void, color = true): Texture {
  const element = document.createElement("canvas");
  element.width = width;
  element.height = height;
  const ctx = element.getContext("2d");
  if (ctx) draw(ctx);
  const texture = new CanvasTexture(element);
  if (color) texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function speckle(ctx: CanvasRenderingContext2D, width: number, height: number, count: number, alpha: number, seed: number) {
  for (let i = 0; i < count; i++) {
    const light = random(seed + i * 3) > 0.5;
    ctx.fillStyle = light ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
    const size = 1 + random(seed + i * 7) * 2.5;
    ctx.fillRect(random(seed + i) * width, random(seed + i * 13) * height, size, size);
  }
}

function plaster(base: string) {
  const texture = canvas(256, 512, (ctx) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 256, 512);
    speckle(ctx, 256, 512, 1800, 0.012, 11);
    const shade = ctx.createLinearGradient(0, 0, 0, 512);
    shade.addColorStop(0, "rgba(0,0,0,0.28)");
    shade.addColorStop(0.08, "rgba(0,0,0,0.06)");
    shade.addColorStop(0.55, "rgba(0,0,0,0)");
    shade.addColorStop(0.9, "rgba(0,0,0,0.1)");
    shade.addColorStop(1, "rgba(0,0,0,0.32)");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, 256, 512);
  });
  texture.wrapS = RepeatWrapping;
  return texture;
}

function stone(base: string) {
  const texture = canvas(512, 512, (ctx) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 512, 512);
    const tint = new Color(base);
    for (let i = 0; i < 4; i++) {
      const x = (i % 2) * 256;
      const y = Math.floor(i / 2) * 256;
      const shift = (random(i + 40) - 0.5) * 0.06;
      ctx.fillStyle = `#${tint.clone().offsetHSL(0, 0, shift).getHexString()}`;
      ctx.fillRect(x, y, 256, 256);
    }
    for (let i = 0; i < 90; i++) {
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 40 + random(i) * 90);
      const dark = random(i + 5) > 0.5;
      g.addColorStop(0, dark ? "rgba(0,0,0,0.05)" : "rgba(255,255,255,0.05)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.save();
      ctx.translate(random(i + 9) * 512, random(i + 17) * 512);
      ctx.fillStyle = g;
      ctx.fillRect(-130, -130, 260, 260);
      ctx.restore();
    }
    speckle(ctx, 512, 512, 5000, 0.035, 77);
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.fillRect(0, 0, 512, 2);
    ctx.fillRect(0, 256, 512, 2);
    ctx.fillRect(0, 0, 2, 512);
    ctx.fillRect(256, 0, 2, 512);
  });
  texture.wrapS = texture.wrapT = RepeatWrapping;
  return texture;
}

function edges() {
  return canvas(
    256,
    4,
    (ctx) => {
      const g = ctx.createLinearGradient(0, 0, 256, 0);
      g.addColorStop(0, "#5a5a5a");
      g.addColorStop(0.07, "#e0e0e0");
      g.addColorStop(0.15, "#ffffff");
      g.addColorStop(0.85, "#ffffff");
      g.addColorStop(0.93, "#e0e0e0");
      g.addColorStop(1, "#5a5a5a");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 4);
    },
    false,
  );
}

export type Surfaces = { plaster: Texture; stone: Texture; edges: Texture };

export function useSurfaces(palette: MuseumPalette): Surfaces {
  const surfaces = useMemo(() => ({ plaster: plaster(palette.wall), stone: stone(palette.floor), edges: edges() }), [palette]);
  useEffect(() => () => Object.values(surfaces).forEach((texture) => texture.dispose()), [surfaces]);
  return surfaces;
}
