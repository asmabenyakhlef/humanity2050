"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { camera as view } from "@/config/museum";
import { intro, walk } from "@/config/space";
import { easeInOut, lerp, progress } from "@/lib/ease";
import { setLook } from "../input";
import type { MuseumPalette } from "../palette";
import { stage } from "../stage";
import { elapsed } from "../store";
import { Fader } from "./Fader";

type Props = { from: number; to: number; playing: boolean; palette: MuseumPalette; reducedMotion: boolean; onLanded: () => void };

/**
 * The visitor's arrival: behind the start screen the camera waits just inside the glass doors, the hall half lit.
 * On "enter", the lights come up and the visitor walks into the lobby, then takes control where the walk ends.
 */
export function IntroSequence({ from, to, playing, palette, reducedMotion, onLanded }: Props) {
  const done = useRef(false);
  const total = reducedMotion ? intro.reduced : intro.walk;

  useFrame((state) => {
    const t = playing ? elapsed() : 0;
    const walked = reducedMotion ? (playing ? 1 : 0) : easeInOut(progress(t, 0, intro.walk));
    const step = Math.abs(Math.sin(walked * intro.walk * walk.bob.stride * 1.2 * Math.PI));
    const bob = reducedMotion ? 0 : step * walk.bob.height * Math.sin(walked * Math.PI);
    stage.dim = lerp(0.45, 1, playing ? easeInOut(progress(t, 0, intro.fade)) : 0);
    state.camera.position.set(0, view.eyeHeight + bob, lerp(from, to, walked));
    state.camera.rotation.set(lerp(intro.pitch, 0, walked), 0, 0, "YXZ");
    if (playing && t >= total && !done.current) {
      done.current = true;
      setLook(0, 0);
      onLanded();
    }
  });

  return <Fader at={(t) => (playing ? 1 - progress(t, 0, reducedMotion ? intro.reduced : intro.fade) : 0)} color={palette.void} />;
}
