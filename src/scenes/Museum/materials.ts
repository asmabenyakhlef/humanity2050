"use client";

import { useEffect, useMemo } from "react";
import { AdditiveBlending, Color, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial } from "three";
import { door, exhibit } from "@/config/museum";
import type { MuseumPalette } from "./palette";
import type { Tier } from "./quality";

const glow = (color: string, strength: number) => new Color(color).multiplyScalar(strength);

function createMaterials(palette: MuseumPalette, tier: Tier) {
  return {
    wall: new MeshStandardMaterial({ color: palette.wall, roughness: 0.92 }),
    pedestal: new MeshStandardMaterial({ color: palette.pedestal, roughness: 0.55 }),
    frame: new MeshStandardMaterial({ color: palette.wall, metalness: 0.6, roughness: 0.4 }),
    fixture: new MeshStandardMaterial({ color: palette.wall, metalness: 0.8, roughness: 0.35 }),
    artifact: new MeshStandardMaterial({ color: palette.artifact, metalness: 0.75, roughness: 0.32 }),
    artifactAccent: new MeshStandardMaterial({ color: palette.panel, emissive: palette.past, emissiveIntensity: 0.5, roughness: 0.2 }),
    glass:
      tier === "high"
        ? new MeshPhysicalMaterial({ transmission: 1, roughness: 0.04, thickness: 0.05, ior: 1.5, envMapIntensity: 1.2 })
        : new MeshStandardMaterial({ color: palette.text, transparent: true, opacity: 0.1, roughness: 0.05, depthWrite: false }),
    lampPast: new MeshBasicMaterial({ color: glow(palette.spot, 4), toneMapped: false }),
    lampFuture: new MeshBasicMaterial({ color: glow(palette.future, 4), toneMapped: false }),
    stripPast: new MeshBasicMaterial({ color: glow(palette.past, 1.6), toneMapped: false }),
    stripFuture: new MeshBasicMaterial({ color: glow(palette.future, 1.6), toneMapped: false }),
    doorFrame: new MeshBasicMaterial({ color: glow(palette.present, door.glow), toneMapped: false }),
    projector: new MeshBasicMaterial({
      color: glow(palette.future, exhibit.hologram.glow),
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }),
    hit: new MeshBasicMaterial({ visible: false }),
  };
}

export type MuseumMaterials = ReturnType<typeof createMaterials>;

export function useMuseumMaterials(palette: MuseumPalette, tier: Tier): MuseumMaterials {
  const materials = useMemo(() => createMaterials(palette, tier), [palette, tier]);
  useEffect(() => () => Object.values(materials).forEach((material) => material.dispose()), [materials]);
  return materials;
}
