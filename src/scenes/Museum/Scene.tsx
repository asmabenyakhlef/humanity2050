"use client";

import { use, useMemo } from "react";
import type { ArtifactKind } from "@/config/artifacts";
import { camera, corridor, stars } from "@/config/museum";
import { space } from "@/config/space";
import { startZ, withinRadius, type MuseumExhibit, type Stop } from "@/lib/corridor";
import { PRESENT_YEAR } from "@/lib/timeline";
import type { EventKind } from "@/schemas/event";
import { useMuseumMaterials } from "./materials";
import { readMuseumPalette, type MuseumPalette } from "./palette";
import { Corridor } from "./parts/Corridor";
import { Door } from "./parts/Door";
import { DoorSequence } from "./parts/DoorSequence";
import { Effects, Lighting } from "./parts/Atmosphere";
import { Exhibit } from "./parts/Exhibit";
import { GuideOrb } from "./parts/GuideOrb";
import { Inspector } from "./parts/Inspector";
import { IntroSequence } from "./parts/IntroSequence";
import { Lens } from "./parts/Lens";
import { LightPool } from "./parts/LightPool";
import { Lit } from "./parts/Lit";
import { PointerLook } from "./parts/PointerLook";
import { Ruler } from "./parts/Ruler";
import { Space } from "./parts/Space";
import { Starfield } from "./parts/Starfield";
import { Walker } from "./parts/Walker";
import type { Tier } from "./quality";
import { useMuseum } from "./store";
import { loadFonts } from "./useCanvasTexture";

export type SceneLabels = { here: string; kind: Record<EventKind, string> };

type Props = {
  exhibits: MuseumExhibit[];
  stops: Stop[];
  tier: Tier;
  reducedMotion: boolean;
  labels: SceneLabels;
  models: ArtifactKind[];
  opened: MuseumExhibit | undefined;
  onDoor: () => void;
  onPortal: () => void;
  onLanded: () => void;
};

const fontsOf = ({ fonts }: MuseumPalette) => [`200 64px ${fonts.display}`, `300 64px ${fonts.display}`, `400 32px ${fonts.mono}`];

export function MuseumScene({ exhibits, stops, tier, reducedMotion, labels, models, opened, onDoor, onPortal, onLanded }: Props) {
  const palette = useMemo(() => readMuseumPalette(), []);
  use(loadFonts(fontsOf(palette)));
  const materials = useMuseumMaterials(palette, tier);
  const { index, near, phase } = useMuseum();
  const inCorridor = phase === "start" || phase === "intro" || phase === "corridor" || phase === "door";
  const roaming = phase === "corridor" || phase === "space";

  return (
    <>
      <Lighting palette={palette} fog={inCorridor} />
      <Lens far={phase === "space" ? space.far : camera.far} />
      <PointerLook enabled={roaming && !opened} />
      {phase === "intro" && <IntroSequence z={startZ(stops)} palette={palette} reducedMotion={reducedMotion} onLanded={onLanded} />}
      {phase === "corridor" && <Walker stops={stops} enabled={!opened} onDoor={onDoor} />}
      {phase === "door" && <DoorSequence palette={palette} reducedMotion={reducedMotion} />}
      {phase === "space" && (
        <Space
          exhibits={exhibits}
          models={models}
          near={near}
          opened={opened?.slug}
          palette={palette}
          materials={materials}
          reducedMotion={reducedMotion}
          onPortal={onPortal}
        />
      )}
      {roaming && <GuideOrb palette={palette} reducedMotion={reducedMotion} />}
      {phase === "space" ? (
        <Starfield key="space" count={space.stars[tier]} color={palette.text} radius={space.stars.radius} depth={space.stars.depth} />
      ) : (
        <Starfield key="corridor" count={stars[tier]} color={palette.text} />
      )}
      {inCorridor && (
        <>
          <LightPool stops={stops} palette={palette} />
          <Lit>
            <Corridor stops={stops} index={index} tier={tier} palette={palette} materials={materials} />
            <Ruler stops={stops} index={index} palette={palette} />
          </Lit>
          {stops.map((stop, i) =>
            !withinRadius(i, index, corridor.renderRadius) ? null : stop.type === "door" ? (
              <Door key="door" z={stop.z} year={String(PRESENT_YEAR)} here={labels.here} palette={palette} materials={materials} />
            ) : (
              <Lit key={stop.exhibit.slug}>
                <Exhibit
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
              </Lit>
            ),
          )}
        </>
      )}
      <Inspector
        exhibit={opened}
        hasModel={opened ? models.includes(opened.artifact) : false}
        reducedMotion={reducedMotion}
        palette={palette}
        materials={materials}
      />
      <Effects tier={tier} />
    </>
  );
}
