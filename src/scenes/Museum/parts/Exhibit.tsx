"use client";

import { Suspense } from "react";
import { corridor, dust, exhibit } from "@/config/museum";
import type { MuseumExhibit, Side } from "@/lib/corridor";
import { Artifact } from "../artifacts/Artifact";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";
import type { Tier } from "../quality";
import { Beam } from "./Beam";
import { Panel } from "./Panel";
import { GlassCase } from "./Showcase";

type Props = {
  data: MuseumExhibit;
  side: Side;
  z: number;
  active: boolean;
  opened: boolean;
  kindLabel: string;
  hasModel: boolean;
  tier: Tier;
  reducedMotion: boolean;
  palette: MuseumPalette;
  materials: MuseumMaterials;
};

export function Exhibit({ data, side, z, active, opened, kindLabel, hasModel, tier, reducedMotion, palette, materials }: Props) {
  return (
    <group position={[side * corridor.exhibitOffset, 0, z]}>
      <GlassCase active={active} color={palette.past} glass={materials.glass} pedestalMaterial={materials.pedestal} />
      {!opened && (
        <group position={[0, exhibit.objectHeight, 0]} rotation={[0, -side * 0.5, 0]}>
          <Suspense fallback={null}>
            <Artifact kind={data.artifact} hologram={false} hasModel={hasModel} materials={materials} holoColor={palette.future} reducedMotion={reducedMotion} />
          </Suspense>
        </group>
      )}
      <Beam
        color={palette.past}
        active={active}
        dustCount={dust[tier]}
        reducedMotion={reducedMotion}
        lamp={materials.lampPast}
        fixture={materials.fixture}
      />
      <group
        position={[side * (corridor.width / 2 - corridor.exhibitOffset - 0.03), exhibit.panel.y, 0]}
        rotation={[0, -side * (Math.PI / 2), 0]}
      >
        <Panel year={data.label} title={data.title} kindLabel={kindLabel} speculative={false} accent={palette.past} palette={palette} frame={materials.frame} />
      </group>
    </group>
  );
}
