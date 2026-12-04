"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Color, type Group, type MeshBasicMaterial, type ShaderMaterial } from "three";
import { useGuide } from "@/components/museum/guide";
import { contact } from "@/config/story";
import { progress } from "@/lib/ease";
import type { MuseumPalette } from "../palette";
import { haloParameters, setUniform } from "../shaders";
import { Fader } from "../parts/Fader";
import { Warp } from "../parts/Warp";

const { orb } = contact;
const rings = [1.2, 1.75, 2.4];

/**
 * Inside the ship: darkness, a slow drift of light, and the AI, a pulsing core in concentric rings.
 * It glows brighter while it speaks. The words themselves are in the DOM overlay (ContactOverlay).
 */
export function Contact({ palette, reducedMotion }: { palette: MuseumPalette; reducedMotion: boolean }) {
  const group = useRef<Group>(null);
  const core = useRef<MeshBasicMaterial>(null);
  const halo = useRef<ShaderMaterial>(null);
  const ringGroups = useRef<(Group | null)[]>([]);
  const { speaking } = useGuide();
  const cyan = useMemo(() => new Color(palette.future), [palette.future]);
  const haloArgs = useMemo(() => haloParameters(palette.future, 0.6), [palette.future]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    state.camera.position.set(0, 0, 0);
    state.camera.rotation.set(reducedMotion ? 0 : Math.sin(t * 0.2) * 0.02, reducedMotion ? 0 : Math.sin(t * 0.13) * 0.03, 0, "YXZ");
    const voice = speaking && !reducedMotion ? Math.abs(Math.sin(t * 9)) * 0.5 + Math.abs(Math.sin(t * 5.3)) * 0.3 : 0;
    const breath = reducedMotion ? 0 : Math.sin(t * 1.4) * 0.08;
    group.current?.scale.setScalar(1 + breath + voice * 0.25);
    core.current?.color.copy(cyan).multiplyScalar(orb.glow * (1 + voice));
    setUniform(halo.current, "uOpacity", 0.45 + voice * 0.5);
    ringGroups.current.forEach((g, i) => {
      if (!g || reducedMotion) return;
      g.rotation.x = t * (0.15 + i * 0.07) + i;
      g.rotation.y = t * (0.1 + i * 0.05);
    });
  });

  return (
    <>
      <group position={[0, 0, -orb.distance]}>
        <group ref={group}>
          <mesh>
            <sphereGeometry args={[orb.radius, 32, 24]} />
            <meshBasicMaterial ref={core} toneMapped={false} />
          </mesh>
          <mesh>
            <planeGeometry args={[orb.radius * 7, orb.radius * 7]} />
            <shaderMaterial ref={halo} args={[haloArgs]} />
          </mesh>
        </group>
        {rings.map((r, i) => (
          <group key={r} ref={(g) => void (ringGroups.current[i] = g)}>
            <mesh>
              <torusGeometry args={[orb.radius * r * 2, 0.006, 8, 128]} />
              <meshBasicMaterial color={palette.future} transparent opacity={0.5 - i * 0.12} toneMapped={false} />
            </mesh>
          </group>
        ))}
      </group>
      {!reducedMotion && <Warp at={() => 0.12} color={palette.future} />}
      <Fader at={(t) => 1 - progress(t, 0, 1.2)} color={palette.present} />
    </>
  );
}
