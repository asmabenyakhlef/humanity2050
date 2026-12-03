"use client";

/** Reads a design token (CSS custom property from globals.css) so 3D colors never duplicate hex values. */
export function readToken(name: `--${string}`): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
