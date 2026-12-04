"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, ShaderMaterial } from "three";
import { camera as view } from "@/config/museum";
import { doorSequence as d, ship } from "@/config/space";
import { easeInOut, easeOut, lerp, progress } from "@/lib/ease";
import { hum, whoosh } from "../audio";
import { getPitch, getYaw } from "../input";
import type { MuseumPalette } from "../palette";
import { beamParameters, setUniform } from "../shaders";
import { elapsed, setLit, setPhase } from "../store";
import { Fader } from "./Fader";
import { Ship } from "./Ship";
import { Warp } from "./Warp";

const at = {
  descend: d.flicker,
  beam: d.flicker + d.descend,
  warp: d.flicker + d.descend + d.beam,
  fade: d.flicker + d.descend + d.beam + d.warp,
  end: d.flicker + d.descend + d.beam + d.warp + d.fade,
};
const hover = view.eyeHeight + d.lift + ship.thickness;
const noise = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

type Start = { x: number; z: number; yaw: number; pitch: number };
type Props = { palette: MuseumPalette; reducedMotion: boolean };

export function DoorSequence({ palette, reducedMotion }: Props) {
  const start = useRef<Start | null>(null);
  const done = useRef(false);
  const cue = useRef({ hum: false, whoosh: false });
  const shipRef = useRef<Group>(null);
  const beamRef = useRef<Group>(null);
  const beam = useRef<ShaderMaterial>(null);
  const beamArgs = useMemo(() => beamParameters(palette.future, 0, hover), [palette.future]);
  const end = reducedMotion ? d.reduced : at.end;

  useFrame((state) => {
    const cam = state.camera;
    const t = elapsed();
    const s = (start.current ??= { x: cam.position.x, z: cam.position.z, yaw: getYaw(), pitch: getPitch() });
    if (t >= end && !done.current) {
      done.current = true;
      setPhase("space");
      return;
    }
    if (reducedMotion) return;
    if (t >= at.beam && !cue.current.hum) {
      cue.current.hum = true;
      hum();
    }
    if (t >= at.warp && !cue.current.whoosh) {
      cue.current.whoosh = true;
      whoosh(d.warp + d.fade);
    }

    const flicker = progress(t, 0, d.flicker);
    setLit(flicker < 1 && noise(Math.floor(t * d.flickerRate)) > flicker * flicker);

    const shipX = s.x - Math.sin(s.yaw) * d.shipAhead;
    const shipZ = s.z - Math.cos(s.yaw) * d.shipAhead;
    const descend = easeOut(progress(t, at.descend, d.descend));
    const lift = easeInOut(progress(t, at.beam, d.beam));
    const inside = t >= at.warp;

    const g = shipRef.current;
    if (g) {
      g.visible = t >= at.descend && !inside;
      g.position.set(shipX, lerp(d.shipStart, hover, descend), shipZ);
      g.rotation.y = t * ship.spin;
    }
    if (beamRef.current) {
      beamRef.current.visible = t >= at.beam && !inside;
      beamRef.current.position.set(shipX, hover / 2, shipZ);
    }
    setUniform(beam.current, "uOpacity", ship.beamOpacity * Math.min(1, progress(t, at.beam, 0.4) * 2));

    const pitch = lerp(lerp(s.pitch, d.lookUp, easeInOut(progress(t, at.descend, d.descend))), d.lookInto, lift);
    cam.position.set(lerp(s.x, shipX, lift), view.eyeHeight + d.lift * lift, lerp(s.z, shipZ, lift));
    cam.rotation.set(pitch, s.yaw, 0, "YXZ");
  });

  return (
    <>
      <Ship ref={shipRef} palette={palette} />
      <group ref={beamRef} visible={false}>
        <mesh>
          <cylinderGeometry args={[ship.beamTop, ship.beamBottom, hover, 48, 1, true]} />
          <shaderMaterial ref={beam} args={[beamArgs]} />
        </mesh>
      </group>
      {!reducedMotion && <Warp at={(t) => easeInOut(progress(t, at.warp, d.warp))} color={palette.text} />}
      <Fader at={(t) => progress(t, reducedMotion ? 0 : at.fade, reducedMotion ? d.reduced : d.fade)} color={palette.void} />
    </>
  );
}
