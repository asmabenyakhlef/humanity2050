"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Bloom, DepthOfField, EffectComposer, Noise, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode, type DepthOfFieldEffect } from "postprocessing";
import { useRef } from "react";
import { MathUtils } from "three";
import { corridor, effects, exhibit, lighting } from "@/config/museum";
import { useMuseum } from "../store";
import type { MuseumPalette } from "../palette";
import type { Tier } from "../quality";

export function Lighting({ palette, fog }: { palette: MuseumPalette; fog: boolean }) {
  return (
    <>
      <color attach="background" args={[palette.void]} />
      {fog && <fog attach="fog" args={[palette.void, lighting.fogNear, lighting.fogFar]} />}
      <hemisphereLight args={[palette.present, palette.void, lighting.hemisphere]} />
      <Environment resolution={128} frames={1} environmentIntensity={lighting.environment}>
        <Lightformer form="rect" intensity={2} color={palette.present} position={[0, corridor.height, 0]} rotation-x={Math.PI / 2} scale={[corridor.width, 40, 1]} />
        <Lightformer form="ring" intensity={3} color={palette.past} position={[0, 2, -30]} scale={6} />
        <Lightformer form="rect" intensity={1} color={palette.present} position={[-corridor.width, 2, 0]} rotation-y={Math.PI / 2} scale={[20, 2, 1]} />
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
