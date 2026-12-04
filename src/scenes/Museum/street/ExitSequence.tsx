"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { camera as view } from "@/config/museum";
import { exit } from "@/config/story";
import { walk } from "@/config/space";
import { easeInOut, lerp, progress } from "@/lib/ease";
import { whoosh } from "../audio";
import { getPitch, getYaw, setLook } from "../input";
import type { MuseumPalette } from "../palette";
import { stage } from "../stage";
import { elapsed, setPhase } from "../store";
import { Fader } from "../parts/Fader";

const at = { open: exit.align, out: exit.align + exit.open * 0.7, end: exit.align + exit.open * 0.7 + exit.out };

type Start = { x: number; y: number; z: number; yaw: number; pitch: number };
type Props = { doorZ: number; palette: MuseumPalette; reducedMotion: boolean };

/**
 * Leaving the museum:
 * 1. align: the camera eases from where the visitor stood to the door's axis (shortest turn, no cut)
 * 2. open: both leaves swing out onto the street; the evening air comes in
 * 3. out: the visitor walks through, the light changes from gallery to street, and they stop on the pavement
 * Reduced motion: a short fade through black, straight onto the pavement.
 */
export function ExitSequence({ doorZ, palette, reducedMotion }: Props) {
  const start = useRef<Start | null>(null);
  const done = useRef(false);
  const cue = useRef(false);
  const end = reducedMotion ? exit.reduced : at.end;
  const outside = doorZ - exit.outside;

  useFrame((state) => {
    const cam = state.camera;
    const t = elapsed();
    const s = (start.current ??= { x: cam.position.x, y: cam.position.y, z: cam.position.z, yaw: getYaw(), pitch: getPitch() });
    if (t >= end && !done.current) {
      done.current = true;
      setLook(exit.look.yaw, exit.look.pitch);
      setPhase("street");
    }
    if (reducedMotion) {
      const past = t >= exit.reduced / 2;
      stage.door = 1;
      stage.outside = past ? 1 : 0;
      if (past) cam.position.set(0, view.eyeHeight, outside);
      cam.rotation.set(past ? exit.look.pitch : 0, past ? exit.look.yaw : s.yaw, 0, "YXZ");
      return;
    }
    if (t >= at.open && !cue.current) {
      cue.current = true;
      whoosh(exit.open + exit.out * 0.5);
    }
    const align = easeInOut(progress(t, 0, exit.align));
    const out = easeInOut(progress(t, at.out, exit.out));
    stage.door = easeInOut(progress(t, at.open, exit.open));
    stage.fov = lerp(stage.fov, 0, align);
    const z = lerp(lerp(s.z, doorZ + exit.standOff, align), outside, out);
    stage.outside = progress(doorZ + 1.5 - z, 0, 3);
    const stride = Math.abs(Math.sin(out * exit.out * walk.bob.stride * Math.PI)) * walk.bob.height * Math.sin(out * Math.PI);
    const yawGoal = Math.round(s.yaw / (Math.PI * 2)) * Math.PI * 2;
    cam.position.set(lerp(s.x, 0, align), lerp(s.y, view.eyeHeight, align) + stride, z);
    const look = easeInOut(progress(t, at.out + exit.out * 0.5, exit.out * 0.5));
    cam.rotation.set(lerp(lerp(s.pitch, 0, align), exit.look.pitch, look), lerp(s.yaw, yawGoal, align) + exit.look.yaw * look, 0, "YXZ");
  });

  return (
    <Fader at={(t) => (reducedMotion ? 1 - Math.abs(progress(t, 0, exit.reduced) * 2 - 1) : 0)} color={palette.void} />
  );
}
