"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group } from "three";
import type { ArtifactKind } from "@/config/artifacts";
import { arrival, space } from "@/config/space";
import type { MuseumExhibit } from "@/lib/corridor";
import { easeOut, progress } from "@/lib/ease";
import { buildPath, portalOf } from "@/lib/space";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";
import { Earth, Planets, Sun } from "./Cosmos";
import { Fader } from "./Fader";
import { Flyer } from "./Flyer";
import { Portal } from "./Portal";
import { Ship } from "./Ship";
import { SpaceExhibit } from "./SpaceExhibit";
import { Warp } from "./Warp";

type Props = {
  exhibits: MuseumExhibit[];
  models: ArtifactKind[];
  near: string | null;
  opened: string | undefined;
  paused: boolean;
  palette: MuseumPalette;
  materials: MuseumMaterials;
  reducedMotion: boolean;
  onPortal: () => void;
};

export function Space({ exhibits, models, near, opened, paused, palette, materials, reducedMotion, onPortal }: Props) {
  const points = useMemo(() => buildPath(exhibits), [exhibits]);
  const portal = useMemo(() => portalOf(points), [points]);
  const white = reducedMotion ? arrival.white / 2 : arrival.white;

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
      <Flyer points={points} enabled={!opened && !paused} reducedMotion={reducedMotion} onPortal={onPortal} />
      <ArrivalShip palette={palette} reducedMotion={reducedMotion} />
      {!reducedMotion && <Warp at={(t) => 1 - easeOut(progress(t, 0, arrival.warp))} color={palette.future} />}
      <Fader at={(t) => 1 - progress(t, 0, white)} color={palette.present} />
    </>
  );
}

/** The ship that waits by the arrival point, drifting slowly: the first sign that this is another time. */
function ArrivalShip({ palette, reducedMotion }: { palette: MuseumPalette; reducedMotion: boolean }) {
  const ship = useRef<Group>(null);
  useFrame((state) => {
    const g = ship.current;
    if (!g) return;
    g.visible = true;
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    g.position.set(arrival.ship.x, arrival.ship.y + Math.sin(t * 0.4) * 0.3, space.start.z + arrival.ship.z);
    g.rotation.set(0.18, t * arrival.ship.drift * 0.3, 0.05);
  });
  return <Ship ref={ship} palette={palette} />;
}
