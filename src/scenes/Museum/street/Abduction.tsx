"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, ShaderMaterial } from "three";
import { camera as view } from "@/config/museum";
import { abduction as a, exit, street } from "@/config/story";
import { ship } from "@/config/space";
import { easeInOut, easeOut, lerp, progress } from "@/lib/ease";
import { hum, whoosh } from "../audio";
import type { MuseumPalette } from "../palette";
import { beamParameters, setUniform } from "../shaders";
import { stage } from "../stage";
import { elapsed, setPhase } from "../store";
import { Fader } from "../parts/Fader";
import { Ship } from "../parts/Ship";

/** On the pavement: the doors close behind the visitor, the city carries on… for a few seconds. */
export function StreetPause() {
  const done = useRef(false);
  useFrame((_, delta) => {
    stage.outside = 1;
    stage.lamps = 1;
    stage.alarm = 0;
    stage.door = Math.max(0, stage.door - delta / exit.close);
    if (elapsed() >= street.calm && !done.current) {
      done.current = true;
      setPhase("abduction");
    }
  });
  return null;
}

const descend = a.flicker * 0.6;
const at = { descend, beam: descend + a.descend, lift: descend + a.descend + a.beam, end: descend + a.descend + a.beam + a.lift };
const reduced = { white: 1.2, end: 1.2 + a.reduced };
const scale = 4;
const bottom = a.hover - ship.thickness * 0.5 * scale;
const beam = { top: ship.beamTop * scale, bottom: a.ahead + 1.6, opacity: 0.55 };

type Start = { x: number; z: number; yaw: number; pitch: number };
type Props = { palette: MuseumPalette; reducedMotion: boolean };

/**
 * The street lamps flicker and die, the passers-by stop and look up: a ship comes down out of the clouds,
 * stops above the street, and its beam lifts the visitor into the light.
 */
export function Abduction({ palette, reducedMotion }: Props) {
  const craft = useRef<Group>(null);
  const column = useRef<Group>(null);
  const material = useRef<ShaderMaterial>(null);
  const start = useRef<Start | null>(null);
  const cues = useRef({ hum: false, whoosh: false, done: false });
  const args = useMemo(() => beamParameters(palette.future, 0, bottom), [palette.future]);
  const end = reducedMotion ? reduced.end : at.end;

  useFrame((state, delta) => {
    const cam = state.camera;
    const t = elapsed();
    const s = (start.current ??= { x: cam.position.x, z: cam.position.z, yaw: cam.rotation.y, pitch: cam.rotation.x });
    const cue = cues.current;
    if (!cue.hum) {
      cue.hum = true;
      hum(end + 1, 38);
    }
    if (t >= end && !cue.done) {
      cue.done = true;
      setPhase("contact");
    }
    const ax = s.x - Math.sin(s.yaw) * a.ahead;
    const az = s.z - Math.cos(s.yaw) * a.ahead;
    const fall = reducedMotion ? 1 : easeOut(progress(t, at.descend, a.descend));
    const shine = reducedMotion ? 1 : easeInOut(progress(t, at.beam, a.beam));
    const lift = reducedMotion ? 0 : easeInOut(progress(t, at.lift, a.lift));
    const flicker = Math.sin(t * a.flickerRate) * Math.sin(t * a.flickerRate * 2.3 + 1) > -0.15 ? 1 : 0.1;
    stage.lamps = reducedMotion ? 0 : flicker * (1 - progress(t, 0, a.flicker));
    stage.alarm = reducedMotion ? 1 : progress(t, 0.4, 1.4);

    const g = craft.current;
    if (g) {
      g.visible = true;
      g.scale.setScalar(scale);
      g.position.set(ax, lerp(a.start, a.hover, fall), az);
      g.rotation.y += delta * (reducedMotion ? 0 : ship.spin * 2);
    }
    if (column.current) {
      column.current.visible = shine > 0.001;
      column.current.position.set(ax, bottom / 2, az);
    }
    setUniform(material.current, "uOpacity", beam.opacity * shine);
    if (!reducedMotion && t >= at.lift && !cue.whoosh) {
      cue.whoosh = true;
      whoosh(a.lift + 0.5);
    }

    const look = reducedMotion ? 1 : easeInOut(progress(t, 0.3, at.beam - 0.3));
    cam.position.set(lerp(s.x, ax, lift * 0.7), lerp(view.eyeHeight, bottom - 3, lift), lerp(s.z, az, lift * 0.7));
    cam.rotation.set(lerp(lerp(s.pitch, a.lookUp, look), 1.35, lift), s.yaw, 0, "YXZ");
  });

  const white = (t: number) => (reducedMotion ? progress(t, reduced.white, a.reduced) : progress(t, at.end - a.white, a.white));
  return (
    <>
      <Ship ref={craft} palette={palette} />
      <group ref={column} visible={false}>
        <mesh>
          <cylinderGeometry args={[beam.top, beam.bottom, bottom, 48, 1, true]} />
          <shaderMaterial ref={material} args={[args]} />
        </mesh>
      </group>
      <Fader at={white} color={palette.present} />
    </>
  );
}
