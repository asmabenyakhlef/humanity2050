"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Bloom, DepthOfField, EffectComposer, Noise, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode, type DepthOfFieldEffect } from "postprocessing";
import { useMemo, useRef } from "react";
import { Color, MathUtils, type AmbientLight, type HemisphereLight } from "three";
import { corridor, effects, exhibit, lighting } from "@/config/museum";
import { stage } from "../stage";
import { useMuseum } from "../store";
import type { MuseumPalette } from "../palette";
import type { Tier } from "../quality";

/**
 * Inside the museum: warm gallery air (background and distance haze), sky light from the ceiling,
 * a soft fill, and reflections from the ceiling's light strips. Everything follows stage.dim.
 * In space: the void, no haze.
 */
export function Lighting({ palette, inside }: { palette: MuseumPalette; inside: boolean }) {
  const hemisphere = useRef<HemisphereLight>(null);
  const ambient = useRef<AmbientLight>(null);
  const air = useMemo(() => new Color(palette.air), [palette.air]);

  useFrame(({ scene }) => {
    const dim = inside ? stage.dim : 0.2;
    if (hemisphere.current) hemisphere.current.intensity = lighting.hemisphere * dim;
    if (ambient.current) ambient.current.intensity = lighting.ambient * dim;
    scene.environmentIntensity = lighting.environment * dim;
    if (!inside) return;
    const level = Math.max(stage.dim, 0.08);
    if (scene.background instanceof Color) scene.background.copy(air).multiplyScalar(level);
    scene.fog?.color.copy(air).multiplyScalar(level);
  });

  return (
    <>
      {inside ? <color attach="background" args={[palette.air]} /> : <color attach="background" args={[palette.void]} />}
      {inside && <fog attach="fog" args={[palette.air, lighting.fogNear, lighting.fogFar]} />}
      <hemisphereLight ref={hemisphere} args={[palette.present, palette.floor, lighting.hemisphere]} />
      <ambientLight ref={ambient} color={palette.spot} intensity={lighting.ambient} />
      <Environment resolution={128} frames={1}>
        {[-1, 1].map((s) => (
          <Lightformer key={s} form="rect" intensity={3} color={palette.present} position={[s * corridor.lightStrip.inset, corridor.height, 0]} rotation-x={Math.PI / 2} scale={[0.6, 80, 1]} />
        ))}
        <Lightformer form="rect" intensity={0.8} color={palette.wall} position={[-corridor.width, 2, 0]} rotation-y={Math.PI / 2} scale={[60, 4, 1]} />
        <Lightformer form="rect" intensity={0.8} color={palette.wall} position={[corridor.width, 2, 0]} rotation-y={-Math.PI / 2} scale={[60, 4, 1]} />
      </Environment>
    </>
  );
}

const { bloom, vignette, dof } = effects;
const focus = exhibit.open.distance;

function HighEffects() {
  const depth = useRef<DepthOfFieldEffect>(null);
  const { open } = useMuseum();
  useFrame((_, delta) => {
    if (depth.current) depth.current.bokehScale = MathUtils.damp(depth.current.bokehScale, open ? dof.bokeh : 0, dof.damping, delta);
  });
  return (
    <EffectComposer multisampling={4}>
      <Bloom mipmapBlur luminanceThreshold={bloom.threshold} intensity={bloom.intensity} radius={bloom.radius} />
      <DepthOfField ref={depth} worldFocusDistance={focus} worldFocusRange={dof.range} bokehScale={0} />
      <Noise premultiply opacity={effects.noise} />
      <Vignette offset={vignette.offset} darkness={vignette.darkness} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}

export function Effects({ tier }: { tier: Tier }) {
  if (tier === "low") {
    return (
      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur luminanceThreshold={bloom.threshold} intensity={bloom.intensity} radius={bloom.radius} />
        <Vignette offset={vignette.offset} darkness={vignette.darkness} />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      </EffectComposer>
    );
  }
  return <HighEffects />;
}
