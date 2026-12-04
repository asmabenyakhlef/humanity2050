"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { CapsuleGeometry, MathUtils, SphereGeometry, type Group, type ShaderMaterial } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { useGuide } from "@/components/museum/guide";
import { hologram as h } from "@/config/museum";
import type { Point } from "@/lib/space";
import type { MuseumPalette } from "../palette";
import { haloParameters, hologramParameters, setUniform } from "../shaders";

type Props = { anchor: Point | undefined; history: boolean; palette: MuseumPalette; reducedMotion: boolean };

const limbs: [radius: number, length: number, x: number, y: number, tilt: number, depth: number][] = [
  [0.045, 0.08, 0, 1.5, 0, 1],
  [0.17, 0.36, 0, 1.2, 0, 0.65],
  [0.15, 0.12, 0, 0.9, 0, 0.7],
  [0.07, 0.7, -0.09, 0.45, 0, 1],
  [0.07, 0.7, 0.09, 0.45, 0, 1],
  [0.05, 0.5, -0.25, 1.15, 0.12, 1],
  [0.05, 0.5, 0.25, 1.15, -0.12, 1],
];

function createFigure() {
  const parts = [
    new SphereGeometry(0.11, 24, 16).translate(0, 1.62, 0),
    ...limbs.map(([radius, length, x, y, tilt, depth]) => new CapsuleGeometry(radius, length, 6, 16).scale(1, 1, depth).rotateZ(tilt).translate(x, y, 0)),
  ];
  const figure = mergeGeometries(parts.map((p) => p.toNonIndexed()));
  parts.forEach((p) => p.dispose());
  return figure;
}

export function Hologram({ anchor, history, palette, reducedMotion }: Props) {
  const group = useRef<Group>(null);
  const body = useRef<ShaderMaterial>(null);
  const disc = useRef<ShaderMaterial>(null);
  const state = useRef({ fade: 0, placed: false });
  const { speaking } = useGuide();
  const color = history ? palette.past : palette.future;
  const bodyArgs = useMemo(
    () => hologramParameters(color, { scan: h.scanlines, scanSpeed: h.scanSpeed, flicker: h.flicker, fresnel: h.fresnel, glow: h.glow }),
    [color],
  );
  const discArgs = useMemo(() => haloParameters(color, 0), [color]);
  const figure = useMemo(() => createFigure(), []);
  useEffect(() => () => figure.dispose(), [figure]);

  useFrame(({ camera, clock }, delta) => {
    const g = group.current;
    if (!g) return;
    const s = state.current;
    const shown = Boolean(anchor);
    const duration = reducedMotion ? h.reduced : shown ? h.fadeIn : h.fadeOut;
    s.fade = MathUtils.clamp(s.fade + (shown ? delta : -delta) / duration, 0, 1);
    g.visible = s.fade > 0;
    if (!shown) s.placed = false;
    if (anchor && !s.placed) {
      s.placed = true;
      const dx = anchor.x - camera.position.x;
      const dz = anchor.z - camera.position.z;
      const length = Math.hypot(dx, dz) || 1;
      const [fx, fz] = [dx / length, dz / length];
      g.position.set(anchor.x + fz * h.side - fx * h.toward, anchor.y, anchor.z - fx * h.side - fz * h.toward);
    }
    if (!g.visible) return;
    const t = clock.elapsedTime;
    g.rotation.y = Math.atan2(camera.position.x - g.position.x, camera.position.z - g.position.z) + (reducedMotion ? 0 : Math.sin(t * 0.8) * h.sway);
    const rise = reducedMotion || !shown ? h.height + 0.2 : s.fade * (h.height + 0.2);
    const pulse = speaking && !reducedMotion ? (Math.sin(t * h.pulse.speed) * 0.5 + 0.5) * h.pulse.depth : 0;
    setUniform(body.current, "uTime", t);
    setUniform(body.current, "uBase", g.position.y);
    setUniform(body.current, "uRise", rise);
    setUniform(body.current, "uPulse", pulse);
    setUniform(body.current, "uOpacity", h.opacity * (reducedMotion || !shown ? s.fade : Math.min(1, s.fade * 2)));
    setUniform(disc.current, "uOpacity", h.disc.opacity * s.fade * (1 + pulse));
  });

  return (
    <group ref={group} visible={false}>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[h.disc.radius * 2, h.disc.radius * 2]} />
        <shaderMaterial ref={disc} args={[discArgs]} />
      </mesh>
      <mesh geometry={figure} position={[0, 0.04, 0]}>
        <shaderMaterial ref={body} args={[bodyArgs]} />
      </mesh>
    </group>
  );
}
