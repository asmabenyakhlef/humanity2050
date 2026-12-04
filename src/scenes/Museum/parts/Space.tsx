"use client";

import { useMemo } from "react";
import type { ArtifactKind } from "@/config/artifacts";
import { doorSequence, space } from "@/config/space";
import type { MuseumExhibit } from "@/lib/corridor";
import { progress } from "@/lib/ease";
import { buildPath, portalOf } from "@/lib/space";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";
import { Earth, Planets, Sun } from "./Cosmos";
import { Fader } from "./Fader";
import { Flyer } from "./Flyer";
import { Portal } from "./Portal";
import { SpaceExhibit } from "./SpaceExhibit";

type Props = {
  exhibits: MuseumExhibit[];
  models: ArtifactKind[];
  near: string | null;
  opened: string | undefined;
  palette: MuseumPalette;
  materials: MuseumMaterials;
  reducedMotion: boolean;
  onPortal: () => void;
};

export function Space({ exhibits, models, near, opened, palette, materials, reducedMotion, onPortal }: Props) {
  const points = useMemo(() => buildPath(exhibits), [exhibits]);
  const portal = useMemo(() => portalOf(points), [points]);
  const fade = reducedMotion ? doorSequence.reduced : doorSequence.fade;

  return (
    <>
      <ambientLight intensity={space.ambient} />
      <Sun palette={palette} />
      <Planets reducedMotion={reducedMotion} />
      <Earth reducedMotion={reducedMotion} />
      {points.map((point, i) =>
        opened === point.exhibit.slug ? null : (
          <SpaceExhibit
            key={point.exhibit.slug}
            point={point}
            index={i}
            active={near === point.exhibit.slug}
            hasModel={models.includes(point.exhibit.artifact)}
            reducedMotion={reducedMotion}
            palette={palette}
            materials={materials}
          />
        ),
      )}
      <Portal at={portal} palette={palette} reducedMotion={reducedMotion} />
      <Flyer points={points} enabled={!opened} onPortal={onPortal} />
      <Fader at={(t) => 1 - progress(t, 0, fade)} color={palette.void} />
    </>
  );
}
