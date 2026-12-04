"use client";

import { use, useMemo } from "react";
import type { ArtifactKind } from "@/config/artifacts";
import { camera, corridor } from "@/config/museum";
import { space } from "@/config/space";
import { doorZ, entranceZ, startZ, type MuseumExhibit, type Stop } from "@/lib/corridor";
import type { Locale } from "@/lib/i18n";
import { buildPath, type Point } from "@/lib/space";
import { streetLayout } from "@/lib/street";
import type { EventKind } from "@/schemas/event";
import { useMuseumMaterials } from "./materials";
import { readMuseumPalette, type MuseumPalette } from "./palette";
import { Effects, Lighting } from "./parts/Atmosphere";
import { GuideOrb } from "./parts/GuideOrb";
import { Hologram } from "./parts/Hologram";
import { Inspector } from "./parts/Inspector";
import { IntroSequence } from "./parts/IntroSequence";
import { Lens } from "./parts/Lens";
import { PointerLook } from "./parts/PointerLook";
import { Space } from "./parts/Space";
import { Starfield } from "./parts/Starfield";
import { Walker } from "./parts/Walker";
import { Interior } from "./Interior";
import type { LobbySigns } from "./parts/Lobby";
import type { Tier } from "./quality";
import { useMuseum, type Phase } from "./store";
import { Abduction, StreetPause } from "./street/Abduction";
import { Contact } from "./street/Contact";
import { ExitSequence } from "./street/ExitSequence";
import { LampLights } from "./street/Lamps";
import { Street } from "./street/Street";
import { useSurfaces } from "./surfaces";
import { loadFonts } from "./useCanvasTexture";

export type SceneLabels = {
  kind: Record<EventKind, string>;
  lobby: LobbySigns;
  door: { name: string };
};

type Props = {
  lang: Locale;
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
const onEarth: Phase[] = ["start", "intro", "corridor", "exit", "street", "abduction"];
const outdoors: Phase[] = ["exit", "street", "abduction"];

export function MuseumScene({ lang, exhibits, stops, tier, reducedMotion, labels, models, opened, onDoor, onPortal, onLanded }: Props) {
  const palette = useMemo(() => readMuseumPalette(), []);
  use(loadFonts(fontsOf(palette)));
  const surfaces = useSurfaces(palette);
  const materials = useMuseumMaterials(palette, tier, surfaces);
  const layout = useMemo(() => streetLayout(doorZ(stops)), [stops]);
  const anchors = useMemo(() => {
    const map = new Map<string, Point>();
    for (const stop of stops) if (stop.type === "exhibit") map.set(stop.exhibit.slug, { x: stop.side * corridor.exhibitOffset, y: 0, z: stop.z });
    for (const p of buildPath(exhibits)) map.set(p.exhibit.slug, { x: p.x, y: p.y - space.platform.drop, z: p.z });
    return map;
  }, [stops, exhibits]);
  const { index, near, phase, holo } = useMuseum();
  const shown = exhibits.find((e) => e.slug === holo);
  const earth = onEarth.includes(phase);
  const roaming = phase === "corridor" || phase === "street" || phase === "space";
  const free = !opened && !holo;
  const nearExit = index >= stops.length - 1 - corridor.renderRadius;

  return (
    <>
      <Lighting palette={palette} inside={earth} />
      <Lens far={phase === "space" ? space.far : camera.far} />
      <PointerLook enabled={roaming && free} />
      {(phase === "start" || phase === "intro") && (
        <IntroSequence from={entranceZ(stops)} to={startZ(stops)} playing={phase === "intro"} palette={palette} reducedMotion={reducedMotion} onLanded={onLanded} />
      )}
      {phase === "corridor" && <Walker stops={stops} area={{ kind: "museum", onDoor }} enabled={free} reducedMotion={reducedMotion} />}
      {phase === "exit" && <ExitSequence doorZ={doorZ(stops)} palette={palette} reducedMotion={reducedMotion} />}
      {phase === "street" && (
        <>
          <Walker stops={stops} area={{ kind: "street", layout }} enabled reducedMotion={reducedMotion} />
          <StreetPause />
        </>
      )}
      {phase === "abduction" && <Abduction palette={palette} reducedMotion={reducedMotion} />}
      {phase === "contact" && <Contact palette={palette} reducedMotion={reducedMotion} />}
      {phase === "space" && (
        <>
          <Space
            exhibits={exhibits}
            models={models}
            near={near}
            opened={opened?.slug}
            paused={Boolean(holo)}
            palette={palette}
            materials={materials}
            reducedMotion={reducedMotion}
            onPortal={onPortal}
          />
          <Starfield count={space.stars[tier]} color={palette.text} radius={space.stars.radius} depth={space.stars.depth} />
        </>
      )}
      {/* Always mounted: its light counts (a change in the number of lights recompiles every shader). */}
      <GuideOrb palette={palette} reducedMotion={reducedMotion} shown={roaming && !holo} />
      <Hologram anchor={holo ? anchors.get(holo) : undefined} history={shown?.kind === "historical"} palette={palette} reducedMotion={reducedMotion} />
      {earth && (
        <>
          <Interior
            lang={lang}
            stops={stops}
            index={index}
            near={near}
            opened={opened}
            tier={tier}
            reducedMotion={reducedMotion}
            labels={labels}
            models={models}
            palette={palette}
            materials={materials}
            surfaces={surfaces}
          />
          <LampLights layout={layout} palette={palette} />
          {(nearExit || outdoors.includes(phase)) && (
            <Street layout={layout} name={labels.lobby} palette={palette} materials={materials} surfaces={surfaces} reducedMotion={reducedMotion} />
          )}
        </>
      )}
      <Inspector exhibit={opened} hasModel={opened ? models.includes(opened.artifact) : false} reducedMotion={reducedMotion} palette={palette} materials={materials} />
      <Effects tier={tier} />
    </>
  );
}
