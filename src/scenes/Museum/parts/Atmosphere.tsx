"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Bloom, DepthOfField, EffectComposer, Noise, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode, type DepthOfFieldEffect } from "postprocessing";
import { useMemo, useRef } from "react";
import { Color, Fog, MathUtils, type AmbientLight, type HemisphereLight } from "three";
import { corridor, effects, exhibit, lighting } from "@/config/museum";
import { street } from "@/config/story";
import { lerp } from "@/lib/ease";
import { stage } from "../stage";
import { useMuseum } from "../store";
import type { MuseumPalette } from "../palette";
import type { Tier } from "../quality";

/**
 * On Earth: warm gallery air (background and haze), sky light from the ceiling, a soft fill and reflections
 * from the ceiling's light strips, all following stage.dim; out on the street (stage.outside) the same lights
 * turn into night: blue sky light, asphalt bounce, city haze. In space and inside the ship: the void, no haze.
 */
const mix = new Color();

export function Lighting({ palette, inside }: { palette: MuseumPalette; inside: boolean }) {
  const hemisphere = useRef<HemisphereLight>(null);
  const ambient = useRef<AmbientLight>(null);
  const colors = useMemo(
    () => ({
      air: new Color(palette.air),
      haze: new Color(palette.haze),
      skyIn: new Color(palette.present),
      skyOut: new Color(palette.muted),
      groundIn: new Color(palette.floor),
      groundOut: new Color(palette.asphalt),
    }),
    [palette],
  );

  useFrame(({ scene }) => {
    const out = inside ? stage.outside : 0;
    const dim = inside ? stage.dim : 0.2;
    const h = hemisphere.current;
    if (h) {
      h.intensity = lerp(lighting.hemisphere * dim, street.hemisphere, out);
      h.color.lerpColors(colors.skyIn, colors.skyOut, out);
      h.groundColor.lerpColors(colors.groundIn, colors.groundOut, out);
    }
    if (ambient.current) ambient.current.intensity = lerp(lighting.ambient * dim, street.ambient, out);
    scene.environmentIntensity = lerp(lighting.environment * dim, street.environment, out);
    if (!inside) return;
    const level = Math.max(stage.dim, 0.08);
    mix.copy(colors.air).multiplyScalar(level).lerp(colors.haze, out);
    if (scene.background instanceof Color) scene.background.copy(mix);
    if (scene.fog instanceof Fog) {
      scene.fog.color.copy(mix);
      scene.fog.near = lerp(lighting.fogNear, street.fogNear, out);
      scene.fog.far = lerp(lighting.fogFar, street.fogFar, out);
    }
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
