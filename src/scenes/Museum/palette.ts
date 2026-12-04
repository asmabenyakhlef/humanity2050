"use client";

import { readToken } from "../readToken";

export function readMuseumPalette() {
  return {
    void: readToken("--color-void"),
    wall: readToken("--color-museum-wall"),
    floor: readToken("--color-museum-floor"),
    ceiling: readToken("--color-museum-ceiling"),
    trim: readToken("--color-museum-trim"),
    air: readToken("--color-museum-air"),
    panel: readToken("--color-museum-panel"),
    pedestal: readToken("--color-museum-pedestal"),
    artifact: readToken("--color-museum-artifact"),
    spot: readToken("--color-museum-spot"),
    present: readToken("--color-museum-present"),
    past: readToken("--color-era-history"),
    future: readToken("--color-era-future"),
    text: readToken("--color-fg-0"),
    muted: readToken("--color-fg-2"),
    fonts: { display: readToken("--font-display"), mono: readToken("--font-mono") },
  };
}

export type MuseumPalette = ReturnType<typeof readMuseumPalette>;
