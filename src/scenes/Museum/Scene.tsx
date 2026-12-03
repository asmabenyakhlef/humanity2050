"use client";

import { use, useMemo } from "react";
import type { ArtifactKind } from "@/config/artifacts";
import { corridor } from "@/config/museum";
import { withinRadius, type Stop } from "@/lib/corridor";
import { PRESENT_YEAR } from "@/lib/timeline";
import type { EventKind } from "@/schemas/event";
import { useMuseumMaterials } from "./materials";
import { readMuseumPalette, type MuseumPalette } from "./palette";
import { CameraRig } from "./parts/CameraRig";
import { Corridor } from "./parts/Corridor";
import { Door } from "./parts/Door";
import { Effects, Lighting } from "./parts/Atmosphere";
import { Exhibit } from "./parts/Exhibit";
import { GuideOrb } from "./parts/GuideOrb";
import { LightPool } from "./parts/LightPool";
import { Ruler } from "./parts/Ruler";
import type { Tier } from "./quality";
import { useMuseum } from "./store";
import { loadFonts } from "./useCanvasTexture";

export type SceneLabels = { here: string; kind: Record<EventKind, string> };

type Props = {
  stops: Stop[];
  tier: Tier;
  reducedMotion: boolean;
  labels: SceneLabels;
  models: ArtifactKind[];
  onSelect: (index: number) => void;
};

const fontsOf = ({ fonts }: MuseumPalette) => [`200 64px ${fonts.display}`, `300 64px ${fonts.display}`, `400 32px ${fonts.mono}`];

export function MuseumScene({ stops, tier, reducedMotion, labels, models, onSelect }: Props) {
  const palette = useMemo(() => readMuseumPalette(), []);
  use(loadFonts(fontsOf(palette)));
  const materials = useMuseumMaterials(palette, tier);
  const { index, arrived, open } = useMuseum();

  return (
    <>
      <Lighting palette={palette} />
      <CameraRig stops={stops} reducedMotion={reducedMotion} />
      <GuideOrb palette={palette} reducedMotion={reducedMotion} />
      <Corridor stops={stops} index={index} tier={tier} palette={palette} materials={materials} />
      <Ruler stops={stops} index={index} palette={palette} />
      <LightPool stops={stops} palette={palette} />
      {stops.map((stop, i) =>
        !withinRadius(i, index, corridor.renderRadius) ? null : stop.type === "door" ? (
          <Door key="door" z={stop.z} year={String(PRESENT_YEAR)} here={labels.here} palette={palette} materials={materials} />
        ) : (
          <Exhibit
            key={stop.exhibit.slug}
            data={stop.exhibit}
            side={stop.side}
            z={stop.z}
            view={stop.view}
            active={arrived && index === i}
            opened={open && index === i}
            kindLabel={labels.kind[stop.exhibit.kind]}
            hasModel={models.includes(stop.exhibit.artifact)}
            tier={tier}
            reducedMotion={reducedMotion}
            palette={palette}
            materials={materials}
            onSelect={() => onSelect(i)}
          />
        ),
      )}
      <Effects tier={tier} />
    </>
  );
}
