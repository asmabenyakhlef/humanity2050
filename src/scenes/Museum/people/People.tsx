"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { MathUtils, MeshStandardMaterial, type Group as ThreeGroup } from "three";
import type { Person } from "@/lib/crowd";
import { stage } from "../stage";
import { body, createFigures, type FigureGeometry } from "./figure";

/** Live positions of every figure, read by the walker so the visitor can't walk through people. */
export const crowdPositions: { museum: { x: number; z: number }[]; street: { x: number; z: number }[] } = { museum: [], street: [] };

const VISIBLE = 48;
const angleDamp = (from: number, to: number, rate: number, dt: number) => {
  const delta = Math.atan2(Math.sin(to - from), Math.cos(to - from));
  return from + delta * (1 - Math.exp(-rate * dt));
};

type Group = keyof typeof crowdPositions;
type FigureProps = { person: Person; geometry: FigureGeometry; material: MeshStandardMaterial; group: Group; index: number; reducedMotion: boolean };

function Figure({ person, geometry, material, group, index, reducedMotion }: FigureProps) {
  const root = useRef<ThreeGroup>(null);
  const torso = useRef<ThreeGroup>(null);
  const legs = useRef<(ThreeGroup | null)[]>([]);
  const arms = useRef<(ThreeGroup | null)[]>([]);
  const { path } = person;
  const motion = useRef({ u: 0, dir: 1, yaw: person.yaw, gait: person.seed, walking: path ? 1 : 0 });
  const length = path ? Math.hypot(path.bx - path.ax, path.bz - path.az) : 0;

  useFrame((state, delta) => {
    const g = root.current;
    if (!g) return;
    const m = motion.current;
    const dt = Math.min(delta, 0.1);
    const t = state.clock.elapsedTime + person.seed;
    let x = person.x;
    let z = person.z;
    if (path && length > 0) {
      const goal = stage.alarm > 0.2 || reducedMotion ? 0 : 1;
      m.walking = MathUtils.damp(m.walking, goal, 3, dt);
      m.u += m.dir * path.speed * m.walking * dt;
      if (m.u > length || m.u < 0) {
        m.u = MathUtils.clamp(m.u, 0, length);
        m.dir *= -1;
      }
      const k = m.u / length;
      x = path.ax + (path.bx - path.ax) * k;
      z = path.az + (path.bz - path.az) * k;
      m.yaw = angleDamp(m.yaw, Math.atan2((path.bx - path.ax) * m.dir, (path.bz - path.az) * m.dir), 4, dt);
      m.gait += path.speed * m.walking * dt * 2.3;
    }
    const slot = crowdPositions[group][index];
    if (slot) {
      slot.x = x;
      slot.z = z;
    }
    const camera = state.camera.position;
    g.visible = (camera.x - x) ** 2 + (camera.z - z) ** 2 < VISIBLE * VISIBLE;
    if (!g.visible) return;
    g.position.set(x, 0, z);
    g.rotation.y = m.yaw;
    const swing = Math.sin(m.gait) * m.walking;
    const idle = reducedMotion ? 0 : Math.sin(t * 0.6) * 0.015 * (1 - m.walking);
    legs.current.forEach((leg, i) => leg && (leg.rotation.x = swing * 0.42 * (i === 0 ? 1 : -1)));
    arms.current.forEach((arm, i) => {
      if (!arm) return;
      arm.rotation.x = -swing * 0.34 * (i === 0 ? 1 : -1) - stage.alarm * 0.15;
      arm.rotation.z = (i === 0 ? 1 : -1) * (0.06 + idle);
    });
    if (torso.current) {
      torso.current.position.y = body.hip + Math.abs(swing) * 0.022;
      torso.current.rotation.x = -stage.alarm * 0.24;
      torso.current.rotation.z = idle;
    }
  });

  return (
    <group ref={root} position={[person.x, 0, person.z]} rotation={[0, person.yaw, 0]} scale={person.scale}>
      {[-1, 1].map((s, i) => (
        <group key={s} ref={(l) => void (legs.current[i] = l)} position={[s * body.hipX, body.hip, 0]}>
          <mesh geometry={geometry.leg} material={material} />
        </group>
      ))}
      <group ref={torso} position={[0, body.hip, 0]}>
        <mesh geometry={geometry.body} material={material} position={[0, -body.hip, 0]} />
        {[-1, 1].map((s, i) => (
          <group key={s} ref={(a) => void (arms.current[i] = a)} position={[s * body.shoulderX, body.shoulder - body.hip, 0]}>
            <mesh geometry={geometry.arm} material={material} />
          </group>
        ))}
      </group>
    </group>
  );
}

type Props = { people: Person[]; group: Group; reducedMotion: boolean };

export function People({ people, group, reducedMotion }: Props) {
  const figures = useMemo(() => createFigures(), []);
  const material = useMemo(() => new MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.02 }), []);
  useEffect(() => {
    crowdPositions[group] = people.map((p) => ({ x: p.x, z: p.z }));
    return () => {
      crowdPositions[group] = [];
    };
  }, [group, people]);
  useEffect(
    () => () => {
      material.dispose();
      figures.forEach((f) => Object.values(f).forEach((g) => g.dispose()));
    },
    [figures, material],
  );

  return people.map((p, i) => {
    const geometry = figures[p.variant % figures.length];
    return geometry ? <Figure key={p.seed} person={p} geometry={geometry} material={material} group={group} index={i} reducedMotion={reducedMotion} /> : null;
  });
}
