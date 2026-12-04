"use client";

import { useMemo } from "react";
import type { ArtifactKind } from "@/config/artifacts";
import { corridor } from "@/config/museum";
import { doorZ, withinRadius, type MuseumExhibit, type Stop } from "@/lib/corridor";
import { museumCrowd } from "@/lib/crowd";
import type { Locale } from "@/lib/i18n";
import type { MuseumMaterials } from "./materials";
import type { MuseumPalette } from "./palette";
import { Corridor } from "./parts/Corridor";
import { Door } from "./parts/Door";
import { Exhibit } from "./parts/Exhibit";
import { LightPool } from "./parts/LightPool";
import { Lobby } from "./parts/Lobby";
import { Paintings } from "./parts/Paintings";
import { Ruler } from "./parts/Ruler";
import { People } from "./people/People";
import type { Tier } from "./quality";
import type { SceneLabels } from "./Scene";
import type { Surfaces } from "./surfaces";

type Props = {
  lang: Locale;
  stops: Stop[];
  index: number;
  near: string | null;
  opened: MuseumExhibit | undefined;
  tier: Tier;
  reducedMotion: boolean;
  labels: SceneLabels;
  models: ArtifactKind[];
  palette: MuseumPalette;
  materials: MuseumMaterials;
  surfaces: Surfaces;
};

/** The museum inside: entrance hall, gallery, exhibits, paintings, visitors and the exit door. Only stops near the visitor are drawn. */
export function Interior({ lang, stops, index, near, opened, tier, reducedMotion, labels, models, palette, materials, surfaces }: Props) {
  const people = useMemo(() => museumCrowd(stops), [stops]);
  return (
    <>
      <LightPool stops={stops} palette={palette} />
      {index <= corridor.renderRadius && <Lobby stops={stops} signs={labels.lobby} tier={tier} palette={palette} materials={materials} surfaces={surfaces} />}
      <Corridor stops={stops} tier={tier} palette={palette} materials={materials} surfaces={surfaces} />
      <Ruler stops={stops} index={index} palette={palette} />
      {/* Always mounted: its light must not change the scene's light count (that recompiles every shader). */}
      <Door z={doorZ(stops)} name={labels.door.name} palette={palette} materials={materials} />
      <Paintings stops={stops} index={index} lang={lang} palette={palette} materials={materials} />
      <People people={people} group="museum" reducedMotion={reducedMotion} />
      {stops.map((stop, i) =>
        stop.type === "door" || !withinRadius(i, index, corridor.renderRadius) ? null : (
          <Exhibit
            key={stop.exhibit.slug}
            data={stop.exhibit}
            side={stop.side}
            z={stop.z}
            active={near === stop.exhibit.slug}
            opened={opened?.slug === stop.exhibit.slug}
            kindLabel={labels.kind[stop.exhibit.kind]}
            hasModel={models.includes(stop.exhibit.artifact)}
            tier={tier}
            reducedMotion={reducedMotion}
            palette={palette}
            materials={materials}
          />
        ),
      )}
    </>
  );
}
