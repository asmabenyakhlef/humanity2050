"use client";

import { use, useMemo } from "react";
import type { ArtifactKind } from "@/config/artifacts";
import { camera, corridor } from "@/config/museum";
import { space } from "@/config/space";
import { doorZ, entranceZ, startZ, withinRadius, type MuseumExhibit, type Stop } from "@/lib/corridor";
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
import { Lobby, type LobbySigns } from "./parts/Lobby";
import { PointerLook } from "./parts/PointerLook";
import { Ruler } from "./parts/Ruler";
import { Space } from "./parts/Space";
import { Starfield } from "./parts/Starfield";
import { Walker } from "./parts/Walker";
import type { Tier } from "./quality";
import { useMuseum } from "./store";
import { useSurfaces } from "./surfaces";
import { loadFonts } from "./useCanvasTexture";

export type SceneLabels = {
  kind: Record<EventKind, string>;
  lobby: LobbySigns;
  door: { name: string; route: string };
};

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
  const surfaces = useSurfaces(palette);
  const materials = useMuseumMaterials(palette, tier, surfaces);
  const { index, near, phase } = useMuseum();
  const inCorridor = phase === "start" || phase === "intro" || phase === "corridor" || phase === "door";
  const roaming = phase === "corridor" || phase === "space";

  return (
    <>
      <Lighting palette={palette} inside={inCorridor} />
      <Lens far={phase === "space" ? space.far : camera.far} />
      <PointerLook enabled={roaming && !opened} />
      {(phase === "start" || phase === "intro") && (
        <IntroSequence
          from={entranceZ(stops)}
          to={startZ(stops)}
          playing={phase === "intro"}
          palette={palette}
          reducedMotion={reducedMotion}
          onLanded={onLanded}
        />
      )}
      {phase === "corridor" && <Walker stops={stops} enabled={!opened} reducedMotion={reducedMotion} onDoor={onDoor} />}
      {phase === "door" && <DoorSequence doorZ={doorZ(stops)} palette={palette} reducedMotion={reducedMotion} />}
      {phase === "space" && (
        <>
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
          <Starfield count={space.stars[tier]} color={palette.text} radius={space.stars.radius} depth={space.stars.depth} />
        </>
      )}
      {roaming && <GuideOrb palette={palette} reducedMotion={reducedMotion} />}
      {inCorridor && (
        <>
          <LightPool stops={stops} palette={palette} />
          {index <= corridor.renderRadius && (
            <Lobby stops={stops} signs={labels.lobby} tier={tier} palette={palette} materials={materials} surfaces={surfaces} />
          )}
          <Corridor stops={stops} tier={tier} palette={palette} materials={materials} surfaces={surfaces} />
          <Ruler stops={stops} index={index} palette={palette} />
          {/* Always mounted: its light must not change the scene's light count (that recompiles every shader). */}
          <Door z={doorZ(stops)} name={labels.door.name} route={labels.door.route} palette={palette} materials={materials} />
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
