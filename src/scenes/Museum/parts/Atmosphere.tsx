"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Bloom, EffectComposer, N8AO, Noise, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { corridor, effects, lighting } from "@/config/museum";
import type { MuseumPalette } from "../palette";
import type { Tier } from "../quality";

export function Lighting({ palette }: { palette: MuseumPalette }) {
  return (
    <>
      <color attach="background" args={[palette.void]} />
      <fog attach="fog" args={[palette.void, lighting.fogNear, lighting.fogFar]} />
      <hemisphereLight args={[palette.present, palette.void, lighting.hemisphere]} />
      <Environment resolution={128} frames={1} environmentIntensity={lighting.environment}>
        <Lightformer form="rect" intensity={2} color={palette.present} position={[0, corridor.height, 0]} rotation-x={Math.PI / 2} scale={[corridor.width, 40, 1]} />
        <Lightformer form="ring" intensity={3} color={palette.future} position={[0, 2, -30]} scale={6} />
        <Lightformer form="rect" intensity={1} color={palette.present} position={[-corridor.width, 2, 0]} rotation-y={Math.PI / 2} scale={[20, 2, 1]} />
      </Environment>
    </>
  );
}

export function Effects({ tier }: { tier: Tier }) {
  const { bloom, ao, vignette } = effects;
  if (tier === "low") {
    return (
      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur luminanceThreshold={bloom.threshold} intensity={bloom.intensity} radius={bloom.radius} />
        <Vignette offset={vignette.offset} darkness={vignette.darkness} />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      </EffectComposer>
    );
  }
  return (
    <EffectComposer multisampling={4}>
      <N8AO halfRes aoRadius={ao.radius} intensity={ao.intensity} distanceFalloff={ao.falloff} />
      <Bloom mipmapBlur luminanceThreshold={bloom.threshold} intensity={bloom.intensity} radius={bloom.radius} />
      <Noise premultiply opacity={effects.noise} />
      <Vignette offset={vignette.offset} darkness={vignette.darkness} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}
