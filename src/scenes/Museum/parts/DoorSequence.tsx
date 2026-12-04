"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { camera as view } from "@/config/museum";
import { doorSequence as d } from "@/config/space";
import { easeInOut, lerp, progress } from "@/lib/ease";
import { hum, whoosh } from "../audio";
import { getPitch, getYaw } from "../input";
import type { MuseumPalette } from "../palette";
import { stage } from "../stage";
import { elapsed, setPhase } from "../store";
import { Fader } from "./Fader";

/** Beats of the passage through the FUTURE door (seconds from the start of the "door" phase). */
const at = {
  open: d.align,
  through: d.align + d.open,
  white: d.align + d.open + d.through - d.white,
  end: d.align + d.open + d.through,
};
const easeIn = (t: number) => t * t * t;

type Start = { x: number; y: number; z: number; yaw: number; pitch: number; fov: number };
type Props = { doorZ: number; palette: MuseumPalette; reducedMotion: boolean };

/**
 * 1. align: the camera eases from wherever the visitor stood to the door's axis (no cut, shortest turn)
 * 2. open: the museum lights dim, the panels slide apart, light floods in
 * 3. through: the visitor walks into the light while the lens widens, then everything turns white
 */
export function DoorSequence({ doorZ, palette, reducedMotion }: Props) {
  const start = useRef<Start | null>(null);
  const done = useRef(false);
  const cue = useRef({ hum: false, whoosh: false });
  const end = reducedMotion ? d.reduced : at.end;

  useFrame((state) => {
    const cam = state.camera;
    const t = elapsed();
    const s = (start.current ??= { x: cam.position.x, y: cam.position.y, z: cam.position.z, yaw: getYaw(), pitch: getPitch(), fov: stage.fov });
    if (t >= end && !done.current) {
      done.current = true;
      setPhase("space");
      return;
    }
    if (reducedMotion) {
      stage.door = stage.flood = progress(t, 0, d.reduced);
      return;
    }
    if (t >= at.open && !cue.current.hum) {
      cue.current.hum = true;
      hum();
    }
    if (t >= at.through && !cue.current.whoosh) {
      cue.current.whoosh = true;
      whoosh(d.through + d.white);
    }

    const align = easeInOut(progress(t, 0, d.align));
    const open = easeInOut(progress(t, at.open, d.open));
    const through = progress(t, at.through, d.through);
    stage.dim = lerp(1, d.dim, easeInOut(progress(t, d.align * 0.3, d.align + d.open * 0.6)));
    stage.door = open;
    stage.flood = Math.max(open * 0.75, easeInOut(through));
    stage.fov = lerp(s.fov * (1 - align), d.fov, easeIn(through));

    const yawGoal = Math.round(s.yaw / (Math.PI * 2)) * Math.PI * 2;
    const stand = doorZ + d.standOff;
    const z = lerp(lerp(s.z, stand, align), doorZ - d.pastDoor, easeIn(through));
    const pitch = lerp(lerp(s.pitch, d.lookUp, align), 0, through);
    cam.position.set(lerp(s.x, 0, align), lerp(s.y, view.eyeHeight, align), z);
    cam.rotation.set(pitch, lerp(s.yaw, yawGoal, align), 0, "YXZ");
  });

  return <Fader at={(t) => progress(t, reducedMotion ? 0 : at.white, reducedMotion ? d.reduced : d.white)} color={palette.present} />;
}
