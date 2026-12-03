"use client";

import {
  AdditiveBlending,
  DoubleSide,
  IcosahedronGeometry,
  MeshBasicMaterial,
  OctahedronGeometry,
  RingGeometry,
  type MeshBasicMaterialParameters,
} from "three";
import { readToken } from "../readToken";

// Shared geometries: created once, reused by every node.
export const geometries = {
  history: new OctahedronGeometry(0.075, 0),
  future: new IcosahedronGeometry(0.09, 0),
  ring: new RingGeometry(0.16, 0.18, 48),
  hit: new IcosahedronGeometry(0.24, 0), // generous invisible pointer target
};

/** Colors come from the CSS design tokens; materials are additive for a holographic, glow-free look. */
export function readPalette() {
  const history = readToken("--color-era-history");
  const future = readToken("--color-era-future");
  const accent = readToken("--color-accent");
  const holo = (color: string, extra: MeshBasicMaterialParameters = {}) =>
    new MeshBasicMaterial({ color, transparent: true, blending: AdditiveBlending, depthWrite: false, ...extra });

  return {
    history,
    future,
    accent,
    violet: readToken("--color-violet"),
    dim: readToken("--color-fg-2"),
    gridCell: readToken("--color-grid-cell"),
    gridSection: readToken("--color-grid-section"),
    materials: {
      history: holo(history, { opacity: 0.95 }),
      future: holo(future, { opacity: 0.5, wireframe: true }),
      ring: holo(accent, { opacity: 0.8, side: DoubleSide }),
      present: holo(readToken("--color-violet"), { opacity: 0.06, side: DoubleSide }),
      hit: new MeshBasicMaterial({ visible: false }), // raycast-only
    },
  };
}

export type Palette = ReturnType<typeof readPalette>;
