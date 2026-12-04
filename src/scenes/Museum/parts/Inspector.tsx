"use client";

import { PresentationControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import { MathUtils, PerspectiveCamera, type Group } from "three";
import { exhibit as config } from "@/config/museum";
import type { MuseumExhibit } from "@/lib/corridor";
import { Artifact } from "../artifacts/Artifact";
import type { MuseumMaterials } from "../materials";
import type { MuseumPalette } from "../palette";

type Props = {
  exhibit: MuseumExhibit | undefined;
  hasModel: boolean;
  reducedMotion: boolean;
  palette: MuseumPalette;
  materials: MuseumMaterials;
};

const { open, drag } = config;

const panelWidth = (width: number) => (width >= open.breakpoints.lg ? open.panel.lg : width >= open.breakpoints.sm ? open.panel.sm : 0);

export function Inspector({ exhibit, hasModel, reducedMotion, palette, materials }: Props) {
  const group = useRef<Group>(null);

  useFrame((state) => {
    const g = group.current;
    const cam = state.camera;
    if (!g || !(cam instanceof PerspectiveCamera)) return;
    const height = 2 * open.distance * Math.tan(MathUtils.degToRad(cam.fov) / 2);
    const panel = Math.min(panelWidth(state.size.width), state.size.width) / state.size.width;
    const x = panel > 0 ? (-height * cam.aspect * panel) / 2 : 0;
    const y = panel > 0 ? 0 : (height * open.sheet) / 2;
    g.position.set(x, y, -open.distance).applyQuaternion(cam.quaternion).add(cam.position);
    g.quaternion.copy(cam.quaternion);
  });

  return (
    <group ref={group}>
      <pointLight position={[0, 0.4, 0.8]} intensity={exhibit ? open.light : 0} distance={3} color={palette.present} />
      {exhibit && (
        <PresentationControls global cursor speed={drag.speed} polar={[-drag.polar, drag.polar]} azimuth={[-Infinity, Infinity]}>
          <group scale={open.size}>
            <Suspense fallback={null}>
              <Artifact
                kind={exhibit.artifact}
                hologram={exhibit.kind === "speculative"}
                hasModel={hasModel}
                materials={materials}
                holoColor={palette.future}
                reducedMotion={reducedMotion}
              />
            </Suspense>
          </group>
        </PresentationControls>
      )}
    </group>
  );
}
