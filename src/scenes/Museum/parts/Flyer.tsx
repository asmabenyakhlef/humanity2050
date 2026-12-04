"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { MathUtils } from "three";
import { space, walk } from "@/config/space";
import { yearAt } from "@/lib/corridor";
import { boundsOf, portalOf, type PathPoint, type Point } from "@/lib/space";
import { forwardAxis, getPitch, getYaw, running, setLook, strafeAxis, turn, turnAxis } from "../input";
import { setNear, setYear } from "../store";

type Props = { points: PathPoint[]; enabled: boolean; reducedMotion: boolean; onPortal: () => void };

const { fly } = space;
const axes = ["x", "y", "z"] as const;

function pull(value: number, min: number, max: number) {
  if (value < min) return (min - value) * fly.pull;
  if (value > max) return (max - value) * fly.pull;
  return 0;
}

/**
 * Swimming through space: the visitor drifts more than they fly (soft acceleration, long glide),
 * the body sways and rolls gently into turns. Reduced motion keeps the glide without sway or roll.
 */
export function Flyer({ points, enabled, reducedMotion, onPortal }: Props) {
  const portal = useMemo(() => portalOf(points), [points]);
  const bounds = useMemo(() => boundsOf([...points, portal]), [points, portal]);
  const motion = useRef({ position: { x: 0, y: space.start.y, z: space.start.z }, velocity: { x: 0, y: 0, z: 0 }, roll: 0 });

  useEffect(() => setLook(0, 0), []);

  useFrame((state, delta) => {
    const m = motion.current;
    const { position: p, velocity: v } = m;
    const dt = Math.min(delta, walk.maxDelta);
    if (enabled) {
      turn(turnAxis() * walk.touchTurn * dt);
      const yaw = getYaw();
      const pitch = getPitch();
      const f = forwardAxis();
      const s = strafeAxis();
      const boost = running() ? walk.run / walk.speed : 1;
      const speed = (fly.speed * boost) / (Math.hypot(f, s) || 1);
      const goal: Point = {
        x: (-Math.sin(yaw) * Math.cos(pitch) * f + Math.cos(yaw) * s) * speed,
        y: Math.sin(pitch) * f * speed,
        z: (-Math.cos(yaw) * Math.cos(pitch) * f - Math.sin(yaw) * s) * speed,
      };
      for (const axis of axes) {
        v[axis] = MathUtils.damp(v[axis], goal[axis], fly.damping, dt) + pull(p[axis], bounds.min[axis], bounds.max[axis]) * dt;
        p[axis] += v[axis] * dt;
      }

      const fx = -Math.sin(yaw) * Math.cos(pitch);
      const fy = Math.sin(pitch);
      const fz = -Math.cos(yaw) * Math.cos(pitch);
      let near: string | null = null;
      let best = fly.nearDistance;
      for (const point of points) {
        const dx = point.x - p.x;
        const dy = point.y - p.y;
        const dz = point.z - p.z;
        const distance = Math.hypot(dx, dy, dz);
        if (distance < best && (dx * fx + dy * fy + dz * fz) / distance > fly.facing) {
          best = distance;
          near = point.exhibit.slug;
        }
      }
      setNear(near);
      setYear(Math.floor(yearAt(points, p.z)));
      if (Math.hypot(portal.x - p.x, portal.y - p.y, portal.z - p.z) < space.portal.trigger) onPortal();
    } else {
      v.x = v.y = v.z = 0;
    }
    const yaw = getYaw();
    const side = v.x * Math.cos(yaw) - v.z * Math.sin(yaw);
    const t = state.clock.elapsedTime;
    const sway = reducedMotion ? 0 : Math.sin(t * fly.swim.sway) * fly.swim.bob;
    m.roll = MathUtils.damp(m.roll, reducedMotion ? 0 : -side * fly.swim.roll + Math.sin(t * fly.swim.sway * 0.6) * 0.015, 2, dt);
    state.camera.position.set(p.x, p.y + sway, p.z);
    state.camera.rotation.set(getPitch(), yaw, m.roll, "YXZ");
  });

  return null;
}
