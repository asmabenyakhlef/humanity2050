"use client";

import { Billboard } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Color, DoubleSide, Vector3, type Group, type Mesh, type ShaderMaterial } from "three";
import { space } from "@/config/space";
import type { MuseumPalette } from "../palette";
import { setUniform } from "../shaders";
import { cloudParameters, earthParameters, sunHaloParameters } from "../spaceShaders";

const { sun, earth, planets, ring } = space;
const at = (p: { x: number; y: number; z: number }): [number, number, number] => [p.x, p.y, p.z];

export function Sun({ palette }: { palette: MuseumPalette }) {
  const core = useMemo(() => new Color(palette.present).multiplyScalar(sun.glow), [palette.present]);
  const halo = useMemo(() => sunHaloParameters(palette.past, sun.glow * 0.6), [palette.past]);
  return (
    <group position={at(sun.position)}>
      <mesh>
        <sphereGeometry args={[sun.radius, 48, 48]} />
        <meshBasicMaterial color={core} toneMapped={false} fog={false} />
      </mesh>
      <Billboard>
        <mesh>
          <planeGeometry args={[sun.radius * sun.halo * 2, sun.radius * sun.halo * 2]} />
          <shaderMaterial args={[halo]} />
        </mesh>
      </Billboard>
      <pointLight color={palette.present} intensity={sun.light} decay={0} />
    </group>
  );
}

export function Planets({ reducedMotion }: { reducedMotion: boolean }) {
  const pivots = useRef<(Group | null)[]>([]);
  useFrame((state) => {
    if (reducedMotion) return;
    planets.forEach((planet, i) => {
      const pivot = pivots.current[i];
      if (pivot) pivot.rotation.y = planet.phase + state.clock.elapsedTime * planet.speed;
    });
  });

  return (
    <group position={at(sun.position)}>
      {planets.map((planet, i) => (
        <group
          key={planet.orbit}
          rotation-y={planet.phase}
          ref={(pivot) => {
            pivots.current[i] = pivot;
          }}
        >
          <group position={[planet.orbit, 0, 0]}>
            <mesh>
              <sphereGeometry args={[planet.radius, 32, 32]} />
              <meshStandardMaterial color={planet.color} roughness={0.9} />
            </mesh>
            {planet.ring && (
              <mesh rotation={[Math.PI / 2 - ring.tilt, 0, 0]}>
                <ringGeometry args={[planet.radius * ring.inner, planet.radius * ring.outer, 96]} />
                <meshStandardMaterial color={planet.color} side={DoubleSide} transparent opacity={ring.opacity} roughness={1} depthWrite={false} />
              </mesh>
            )}
          </group>
        </group>
      ))}
    </group>
  );
}

export function Earth({ reducedMotion }: { reducedMotion: boolean }) {
  const globe = useRef<Mesh>(null);
  const clouds = useRef<Mesh>(null);
  const cloudMaterial = useRef<ShaderMaterial>(null);
  const toSun = useMemo(() => new Vector3(...at(sun.position)).sub(new Vector3(...at(earth.position))).normalize(), []);
  const surface = useMemo(() => earthParameters(space.earthColors, toSun), [toSun]);
  const sky = useMemo(() => cloudParameters(space.earthColors.cloud, toSun), [toSun]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (globe.current) globe.current.rotation.y = t * earth.spin;
    if (clouds.current) clouds.current.rotation.y = t * earth.clouds;
    setUniform(cloudMaterial.current, "uTime", t);
  });

  return (
    <group position={at(earth.position)} rotation-z={earth.tilt}>
      <mesh ref={globe}>
        <sphereGeometry args={[earth.radius, 96, 96]} />
        <shaderMaterial args={[surface]} />
      </mesh>
      <mesh ref={clouds} scale={earth.cloudScale}>
        <sphereGeometry args={[earth.radius, 64, 64]} />
        <shaderMaterial ref={cloudMaterial} args={[sky]} />
      </mesh>
    </group>
  );
}
