"use client";

import { useEffect, useMemo } from "react";
import { AdditiveBlending, Color, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial } from "three";
import { door, exhibit } from "@/config/museum";
import type { MuseumPalette } from "./palette";
import type { Tier } from "./quality";
import type { Surfaces } from "./surfaces";

const glow = (color: string, strength: number) => new Color(color).multiplyScalar(strength);

function createMaterials(palette: MuseumPalette, tier: Tier, surfaces: Surfaces) {
  return {
    wall: new MeshStandardMaterial({ map: surfaces.plaster, roughness: 0.94 }),
    ceiling: new MeshStandardMaterial({ color: palette.ceiling, roughness: 0.96, emissive: palette.ceiling, emissiveIntensity: 0.32 }),
    trim: new MeshStandardMaterial({ color: palette.trim, metalness: 0.55, roughness: 0.42 }),
    pedestal: new MeshStandardMaterial({ color: palette.pedestal, roughness: 0.55 }),
    frame: new MeshStandardMaterial({ color: palette.trim, metalness: 0.6, roughness: 0.4 }),
    fixture: new MeshStandardMaterial({ color: palette.trim, metalness: 0.8, roughness: 0.35 }),
    artifact: new MeshStandardMaterial({ color: palette.artifact, metalness: 0.75, roughness: 0.32 }),
    artifactAccent: new MeshStandardMaterial({ color: palette.panel, emissive: palette.past, emissiveIntensity: 0.5, roughness: 0.2 }),
    glass:
      tier === "high"
        ? new MeshPhysicalMaterial({ transmission: 1, roughness: 0.04, thickness: 0.05, ior: 1.5, envMapIntensity: 1.2 })
        : new MeshStandardMaterial({ color: palette.text, transparent: true, opacity: 0.1, roughness: 0.05, depthWrite: false }),
    lampPast: new MeshBasicMaterial({ color: glow(palette.spot, 4), toneMapped: false }),
    inlayPast: new MeshStandardMaterial({ color: palette.past, metalness: 0.9, roughness: 0.3, emissive: palette.past, emissiveIntensity: 0.15 }),
    inlayFuture: new MeshBasicMaterial({ color: glow(palette.future, door.glow), toneMapped: false }),
    projector: new MeshBasicMaterial({
      color: glow(palette.future, exhibit.hologram.glow),
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }),
  };
}

export type MuseumMaterials = ReturnType<typeof createMaterials>;

export function useMuseumMaterials(palette: MuseumPalette, tier: Tier, surfaces: Surfaces): MuseumMaterials {
  const materials = useMemo(() => createMaterials(palette, tier, surfaces), [palette, tier, surfaces]);
  useEffect(() => () => Object.values(materials).forEach((material) => material.dispose()), [materials]);
  return materials;
}
