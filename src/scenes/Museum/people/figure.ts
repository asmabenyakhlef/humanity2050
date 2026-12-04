"use client";

import { BoxGeometry, BufferAttribute, CapsuleGeometry, Color, CylinderGeometry, LatheGeometry, SphereGeometry, Vector2, type BufferGeometry } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/**
 * Stylized visitors, in the spirit of architectural scale figures: real proportions, clothing colors, no faces.
 * Each variant is three merged, vertex-colored geometries (body, leg, arm) shared by every figure wearing it.
 */

export const body = { hip: 0.88, shoulder: 1.4, shoulderX: 0.215, hipX: 0.09, leg: 0.86, arm: 0.62 };

type Outfit = { coat: string; trousers: string; skin: string; hair: string; shoes: string };

export const outfits: Outfit[] = [
  { coat: "#2b2f36", trousers: "#1d1f24", skin: "#e2b99b", hair: "#3a2a20", shoes: "#141414" },
  { coat: "#b08d62", trousers: "#2d3340", skin: "#8d5a3b", hair: "#15110f", shoes: "#3b2a1f" },
  { coat: "#1f3550", trousers: "#c9c2b5", skin: "#f0cdb3", hair: "#c9a26b", shoes: "#2a2a2a" },
  { coat: "#6e2a30", trousers: "#232323", skin: "#c68d6a", hair: "#2b1d16", shoes: "#141414" },
  { coat: "#55603f", trousers: "#3a3a3d", skin: "#5c3a26", hair: "#0f0d0c", shoes: "#1c1c1c" },
  { coat: "#d9d3c6", trousers: "#3b4252", skin: "#e8c2a4", hair: "#6b4a2e", shoes: "#5a4634" },
  { coat: "#3e3a52", trousers: "#1e1e22", skin: "#a86f4c", hair: "#1a1411", shoes: "#141414" },
  { coat: "#8a8f96", trousers: "#262b33", skin: "#f3d6c2", hair: "#9a9a9a", shoes: "#2a2a2a" },
  { coat: "#a4502e", trousers: "#2a2d31", skin: "#d7a685", hair: "#4a2f1d", shoes: "#3b2a1f" },
  { coat: "#14171c", trousers: "#14171c", skin: "#7a4b30", hair: "#0f0d0c", shoes: "#0d0d0d" },
];

function paint(geometry: BufferGeometry, hex: string) {
  const color = new Color(hex);
  const count = geometry.getAttribute("position").count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) colors.set([color.r, color.g, color.b], i * 3);
  geometry.setAttribute("color", new BufferAttribute(colors, 3));
  return geometry;
}

const coatProfile = [
  [0, 0.84],
  [0.16, 0.86],
  [0.185, 1.02],
  [0.17, 1.2],
  [0.2, 1.37],
  [0.14, 1.45],
  [0.06, 1.5],
  [0, 1.5],
].map(([r, y]) => new Vector2(r, y));

function bodyGeometry(o: Outfit) {
  const coat = new LatheGeometry(coatProfile, 20).scale(1, 1, 0.72);
  const neck = new CylinderGeometry(0.045, 0.05, 0.1, 10).translate(0, 1.54, 0);
  const head = new SphereGeometry(0.105, 16, 12).scale(0.9, 1.1, 0.96).translate(0, 1.68, 0);
  const hair = new SphereGeometry(0.11, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.55).scale(0.92, 1.08, 1).translate(0, 1.7, -0.01);
  return mergeGeometries([paint(coat, o.coat), paint(neck, o.skin), paint(head, o.skin), paint(hair, o.hair)]);
}

/** A leg hangs from its hip pivot (top at y = 0). */
function legGeometry(o: Outfit) {
  const leg = new CapsuleGeometry(0.068, body.leg - 0.14, 4, 10).translate(0, -body.leg / 2 + 0.02, 0);
  const shoe = new BoxGeometry(0.1, 0.07, 0.24).translate(0, -body.leg + 0.035, 0.05);
  return mergeGeometries([paint(leg.toNonIndexed(), o.trousers), paint(shoe.toNonIndexed(), o.shoes)]);
}

/** An arm hangs from its shoulder pivot (top at y = 0). */
function armGeometry(o: Outfit) {
  const sleeve = new CapsuleGeometry(0.05, body.arm - 0.12, 4, 10).translate(0, -body.arm / 2 + 0.02, 0);
  const hand = new SphereGeometry(0.045, 10, 8).translate(0, -body.arm + 0.02, 0);
  return mergeGeometries([paint(sleeve.toNonIndexed(), o.coat), paint(hand.toNonIndexed(), o.skin)]);
}

export type FigureGeometry = { body: BufferGeometry; leg: BufferGeometry; arm: BufferGeometry };

export function createFigures(): FigureGeometry[] {
  return outfits.map((o) => ({ body: bodyGeometry(o), leg: legGeometry(o), arm: armGeometry(o) }));
}
