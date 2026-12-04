"use client";

import {
  BoxGeometry,
  BufferGeometry,
  CatmullRomCurve3,
  ConeGeometry,
  CylinderGeometry,
  DodecahedronGeometry,
  Euler,
  Matrix4,
  PlaneGeometry,
  Quaternion,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { ArtifactKind } from "@/config/artifacts";

type V3 = [number, number, number];
export type ArtifactGeometry = { body: BufferGeometry; accent: BufferGeometry };

function place(geometry: BufferGeometry, position: V3 = [0, 0, 0], rotation: V3 = [0, 0, 0]) {
  const matrix = new Matrix4().compose(
    new Vector3(...position),
    new Quaternion().setFromEuler(new Euler(...rotation)),
    new Vector3(1, 1, 1),
  );
  const transformed = geometry.index ? geometry.toNonIndexed() : geometry.clone();
  return transformed.applyMatrix4(matrix);
}

const chipTilt = Math.PI / 2.4;
const merge = (...parts: BufferGeometry[]) => mergeGeometries(parts) ?? new BufferGeometry();

function strand(phase: number) {
  const points = Array.from({ length: 48 }, (_, i) => {
    const t = i / 47;
    const angle = t * Math.PI * 4 + phase;
    return new Vector3(Math.cos(angle) * 0.14, t * 0.62 - 0.31, Math.sin(angle) * 0.14);
  });
  return new TubeGeometry(new CatmullRomCurve3(points), 96, 0.018, 6);
}

function rungs() {
  return Array.from({ length: 10 }, (_, i) => {
    const t = (i + 0.5) / 10;
    const angle = t * Math.PI * 4;
    return place(new CylinderGeometry(0.008, 0.008, 0.28, 6), [0, t * 0.62 - 0.31, 0], [0, -angle, Math.PI / 2]);
  });
}

function pins() {
  return [-1, 1].flatMap((side) =>
    Array.from({ length: 7 }, (_, i) => {
      const offset = (i - 3) * 0.055;
      return [
        place(new BoxGeometry(0.02, 0.012, 0.06), [offset, -0.01, side * 0.25]),
        place(new BoxGeometry(0.06, 0.012, 0.02), [side * 0.25, -0.01, offset]),
      ];
    }).flat(),
  );
}

const builders: Record<ArtifactKind, () => ArtifactGeometry> = {
  phone: () => ({
    body: place(new RoundedBoxGeometry(0.3, 0.6, 0.035, 4, 0.03)),
    accent: place(new PlaneGeometry(0.26, 0.5), [0, 0.01, 0.0185]),
  }),
  helix: () => ({ body: merge(place(strand(0)), place(strand(Math.PI))), accent: merge(...rungs()) }),
  rocket: () => ({
    body: merge(
      place(new CylinderGeometry(0.08, 0.09, 0.46, 24)),
      place(new ConeGeometry(0.08, 0.18, 24), [0, 0.32, 0]),
      ...[0, 1, 2].map((i) =>
        place(new BoxGeometry(0.006, 0.12, 0.09), [Math.sin((i * Math.PI * 2) / 3) * 0.11, -0.19, Math.cos((i * Math.PI * 2) / 3) * 0.11], [0, (i * Math.PI * 2) / 3, 0]),
      ),
    ),
    accent: merge(
      place(new ConeGeometry(0.06, 0.08, 16, 1, true), [0, -0.26, 0], [Math.PI, 0, 0]),
      place(new TorusGeometry(0.035, 0.008, 8, 24), [0, 0.12, 0.085]),
    ),
  }),
  satellite: () => ({
    body: merge(
      place(new BoxGeometry(0.18, 0.22, 0.18)),
      place(new SphereGeometry(0.1, 24, 8, 0, Math.PI * 2, 0, Math.PI / 3.2), [0, 0.2, 0], [Math.PI, 0, 0]),
      place(new CylinderGeometry(0.008, 0.008, 0.18, 6), [0, 0.15, 0]),
      place(new CylinderGeometry(0.006, 0.006, 0.6, 6), [0, 0, 0], [0, 0, Math.PI / 2]),
    ),
    accent: merge(place(new BoxGeometry(0.4, 0.006, 0.16), [-0.34, 0, 0]), place(new BoxGeometry(0.4, 0.006, 0.16), [0.34, 0, 0])),
  }),
  chip: () => ({
    body: merge(place(new BoxGeometry(0.44, 0.04, 0.44)), ...pins()).rotateX(chipTilt),
    accent: place(new BoxGeometry(0.2, 0.02, 0.2), [0, 0.03, 0]).rotateX(chipTilt),
  }),
  robotArm: () => ({
    body: merge(
      place(new CylinderGeometry(0.13, 0.15, 0.06, 32), [0, -0.3, 0]),
      place(new BoxGeometry(0.06, 0.3, 0.06), [0, -0.13, 0]),
      place(new BoxGeometry(0.05, 0.28, 0.05), [0.1, 0.1, 0], [0, 0, -0.8]),
      place(new BoxGeometry(0.03, 0.12, 0.03), [0.22, 0.26, 0], [0, 0, 0.6]),
    ),
    accent: merge(
      place(new SphereGeometry(0.045, 16, 12), [0, 0.02, 0]),
      place(new SphereGeometry(0.035, 16, 12), [0.2, 0.2, 0]),
      place(new TorusGeometry(0.03, 0.008, 8, 16), [0.19, 0.32, 0], [0, 0, 0.6]),
    ),
  }),
  globe: () => ({
    body: place(new SphereGeometry(0.24, 32, 20)),
    accent: merge(
      place(new TorusGeometry(0.34, 0.006, 6, 96), [0, 0, 0], [Math.PI / 2 - 0.4, 0, 0]),
      place(new CylinderGeometry(0.006, 0.006, 0.66, 6), [0, 0, 0], [0.4, 0, 0]),
    ),
  }),
  artifact: () => ({
    body: merge(place(new DodecahedronGeometry(0.2)), place(new CylinderGeometry(0.03, 0.06, 0.14, 12), [0, -0.27, 0])),
    accent: merge(
      place(new TorusGeometry(0.3, 0.006, 6, 96), [0, 0, 0], [Math.PI / 2 - 0.3, 0.2, 0]),
      place(new TorusGeometry(0.26, 0.006, 6, 96), [0, 0, 0], [Math.PI / 2 + 0.5, -0.4, 0]),
    ),
  }),
};

const cache = new Map<ArtifactKind, ArtifactGeometry>();

export function artifactGeometry(kind: ArtifactKind): ArtifactGeometry {
  const cached = cache.get(kind);
  if (cached) return cached;
  const built = builders[kind]();
  cache.set(kind, built);
  return built;
}
