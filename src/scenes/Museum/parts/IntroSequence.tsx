"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { camera as view } from "@/config/museum";
import { intro } from "@/config/space";
import { easeOut, lerp, progress } from "@/lib/ease";
import { setLook } from "../input";
import type { MuseumPalette } from "../palette";
import { elapsed } from "../store";
import { Fader } from "./Fader";
import { Warp } from "./Warp";

type Props = { z: number; palette: MuseumPalette; reducedMotion: boolean; onLanded: () => void };

export function IntroSequence({ z, palette, reducedMotion, onLanded }: Props) {
  const done = useRef(false);
  const total = reducedMotion ? intro.reduced : intro.fall + intro.land;

  useFrame((state) => {
    const t = elapsed();
    const land = reducedMotion ? 1 : easeOut(progress(t, intro.fall, intro.land));
    state.camera.position.set(0, view.eyeHeight + intro.height * (1 - land), z);
    state.camera.rotation.set(lerp(intro.pitch, 0, land), 0, 0, "YXZ");
    if (t >= total && !done.current) {
      done.current = true;
      setLook(0, 0);
      onLanded();
    }
  });

  const fade = reducedMotion ? (t: number) => 1 - progress(t, 0, intro.reduced) : (t: number) => 1 - progress(t, intro.fall, intro.land);
  return (
    <>
      {!reducedMotion && <Warp at={(t) => 1 - progress(t, intro.fall - 0.4, 0.8)} color={palette.past} layer={1100} />}
      <Fader at={fade} color={palette.void} />
    </>
  );
}
