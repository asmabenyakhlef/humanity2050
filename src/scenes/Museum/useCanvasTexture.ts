"use client";

import { useEffect, useMemo } from "react";
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";

export type Draw = (ctx: CanvasRenderingContext2D, width: number, height: number) => void;

let fontsReady: Promise<unknown> | undefined;

export function loadFonts(fonts: string[]): Promise<unknown> {
  fontsReady ??= Promise.all(fonts.map((font) => document.fonts.load(font))).catch(() => undefined);
  return fontsReady;
}

/** A texture drawn once on a canvas; `repeat` tiles it (for textures whose UVs go past 1). */
export function useCanvasTexture(width: number, height: number, draw: Draw, repeat = false): CanvasTexture {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (ctx) draw(ctx, width, height);
    const created = new CanvasTexture(canvas);
    created.colorSpace = SRGBColorSpace;
    created.anisotropy = 8;
    if (repeat) created.wrapS = created.wrapT = RepeatWrapping;
    return created;
  }, [width, height, draw, repeat]);

  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

export function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const candidate = line ? `${line} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}
