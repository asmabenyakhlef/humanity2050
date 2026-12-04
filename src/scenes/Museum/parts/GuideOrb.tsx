"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Color, MathUtils, Vector3, type Group, type PointLight, type ShaderMaterial } from "three";
import { useGuide } from "@/components/museum/guide";
import { guide } from "@/config/museum";
import type { MuseumPalette } from "../palette";
import { haloParameters } from "../shaders";
import { useMuseum } from "../store";

const { orb } = guide;

/** The guide, a small light floating beside the visitor. Always mounted (its light counts); hidden while a sequence plays. */
export function GuideOrb({ palette, reducedMotion, shown }: { palette: MuseumPalette; reducedMotion: boolean; shown: boolean }) {
  const group = useRef<Group>(null);
  const halo = useRef<ShaderMaterial>(null);
  const light = useRef<PointLight>(null);
  const { speaking } = useGuide();
  const { open } = useMuseum();
  const offset = useMemo(() => new Vector3(...orb.offset), []);
  const core = useMemo(() => new Color(palette.present).multiplyScalar(orb.glow), [palette.present]);
  const haloArgs = useMemo(() => haloParameters(palette.present, orb.haloOpacity), [palette.present]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.visible = shown;
    const t = state.clock.elapsedTime;
    g.position.copy(offset).applyQuaternion(state.camera.quaternion).add(state.camera.position);
    g.quaternion.copy(state.camera.quaternion);
    if (!reducedMotion) g.position.y += Math.sin(t * orb.floatSpeed) * orb.floatAmplitude;
    const pulse = speaking ? 1 + (reducedMotion ? orb.pulseDepth : Math.sin(t * orb.pulseSpeed) * orb.pulseDepth) : 1;
    g.scale.setScalar(pulse);
    const opacity = halo.current?.uniforms.uOpacity;
    if (opacity) opacity.value = orb.haloOpacity * pulse;
    if (light.current) {
      const goal = shown ? (open ? orb.light.open : orb.light.idle) : 0;
      light.current.intensity = MathUtils.damp(light.current.intensity, goal, orb.light.damping, delta);
    }
  });

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[orb.radius, 24, 16]} />
        <meshBasicMaterial color={core} toneMapped={false} />
      </mesh>
      <mesh>
        <planeGeometry args={[orb.halo, orb.halo]} />
        <shaderMaterial ref={halo} args={[haloArgs]} />
      </mesh>
      <pointLight ref={light} color={palette.present} intensity={orb.light.idle} distance={orb.light.distance} />
    </group>
  );
}
