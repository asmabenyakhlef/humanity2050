"use client";

import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { AnimatePresence, useReducedMotion } from "motion/react";
import { Suspense, useEffect, useMemo, useState } from "react";
import { ExhibitPanel, type PanelLabels } from "@/components/museum/ExhibitPanel";
import { speak, stopGuide } from "@/components/museum/guide";
import { rememberExhibit, resetMemory } from "@/components/museum/memory";
import { LabHud } from "@/components/museum/LabHud";
import type { ArtifactKind } from "@/config/artifacts";
import { camera, quality } from "@/config/museum";
import { buildStops, startView, type MuseumExhibit } from "@/lib/corridor";
import type { Locale } from "@/lib/i18n";
import { detectTier, type Tier } from "./quality";
import { MuseumScene, type SceneLabels } from "./Scene";
import { getMuseumState, goTo, resetMuseum, setOpen, useMuseum } from "./store";
import { useMuseumKeys } from "./useMuseumKeys";
import { usePageVisible } from "./usePageVisible";

export type MuseumProps = {
  lang: Locale;
  exhibits: MuseumExhibit[];
  models: ArtifactKind[];
  labels: PanelLabels & SceneLabels;
};

export function Museum({ lang, exhibits, models, labels }: MuseumProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const visible = usePageVisible();
  const [tier, setTier] = useState<Tier>(detectTier);
  const stops = useMemo(() => buildStops(exhibits), [exhibits]);
  const { index, arrived, open } = useMuseum();
  const stop = stops[index];
  const canEnter = arrived && !open && stop?.type === "exhibit";

  useEffect(
    () => () => {
      stopGuide();
      resetMuseum();
      resetMemory();
    },
    [],
  );

  const travel = (i: number) => {
    stopGuide();
    goTo(Math.min(Math.max(i, 0), stops.length - 1));
  };
  const move = (delta: number) => travel(getMuseumState().index + delta);
  const enter = () => {
    const state = getMuseumState();
    const current = stops[state.index];
    if (!state.arrived || state.open || current?.type !== "exhibit") return;
    setOpen(true);
    rememberExhibit(current.exhibit.slug);
    speak(current.exhibit.summary, lang);
  };
  const close = () => {
    stopGuide();
    setOpen(false);
  };
  const select = (i: number) => (i === getMuseumState().index ? enter() : travel(i));

  useMuseumKeys({ onPrevious: () => move(-1), onNext: () => move(1), onEnter: enter, onEscape: close });

  return (
    <div className="fixed inset-0 bg-void">
      <Canvas
        aria-hidden
        frameloop={visible ? "always" : "never"}
        dpr={[1, quality.maxDpr[tier]]}
        performance={{ min: quality.minPerformance }}
        gl={{ antialias: false, powerPreference: "high-performance", stencil: false }}
        camera={{ fov: camera.fov, near: camera.near, far: camera.far, position: startView(stops) }}
      >
        <PerformanceMonitor bounds={() => [quality.fpsDecline, quality.fpsIncline]} onDecline={() => setTier("low")} />
        <AdaptiveDpr pixelated />
        <Suspense fallback={null}>
          <MuseumScene
            stops={stops}
            tier={tier}
            reducedMotion={reducedMotion}
            labels={labels}
            models={models}
            onSelect={select}
          />
        </Suspense>
      </Canvas>
      <LabHud
        lang={lang}
        labels={labels}
        stop={stop}
        canEnter={canEnter}
        atStart={index === 0}
        atEnd={index === stops.length - 1}
        onPrevious={() => move(-1)}
        onNext={() => move(1)}
        onEnter={enter}
      />
      <AnimatePresence>
        {open && stop?.type === "exhibit" && (
          <ExhibitPanel key={stop.exhibit.slug} exhibit={stop.exhibit} lang={lang} labels={labels} onClose={close} />
        )}
      </AnimatePresence>
    </div>
  );
}
