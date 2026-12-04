"use client";

import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { AnimatePresence, useReducedMotion } from "motion/react";
import { Suspense, useEffect, useMemo, useState } from "react";
import { ExhibitPanel, type PanelLabels } from "@/components/museum/ExhibitPanel";
import { speak, stopGuide, unlockSpeech, useGuide } from "@/components/museum/guide";
import { Ending } from "@/components/museum/Ending";
import { Hud } from "@/components/museum/Hud";
import { IntroOverlay } from "@/components/museum/IntroOverlay";
import { StartScreen } from "@/components/museum/StartScreen";
import { rememberExhibit, resetMemory } from "@/components/museum/memory";
import type { ArtifactKind } from "@/config/artifacts";
import { camera, quality } from "@/config/museum";
import { intro } from "@/config/space";
import { buildStops, type MuseumExhibit } from "@/lib/corridor";
import type { Locale } from "@/lib/i18n";
import { click, setAmbience, setAudioMuted, unlockAudio, whoosh } from "./audio";
import { detectTier, type Tier } from "./quality";
import { MuseumScene, type SceneLabels } from "./Scene";
import { getMuseumState, resetMuseum, setOpen, setPhase, useMuseum } from "./store";
import { useControls } from "./useControls";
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
  const { phase, near, year, open } = useMuseum();
  const find = (slug: string | null) => exhibits.find((e) => e.slug === slug);
  const opened = find(open);
  const { muted } = useGuide();
  const fall = reducedMotion ? intro.reduced : intro.fall + intro.land;

  useEffect(() => setAudioMuted(muted), [muted]);

  useEffect(() => {
    setAmbience(phase === "corridor" || phase === "space" ? phase : "none");
  }, [phase]);

  useEffect(
    () => () => {
      stopGuide();
      setAmbience("none");
      resetMuseum();
      resetMemory();
    },
    [],
  );

  const enter = () => {
    const state = getMuseumState();
    const exhibit = find(state.near);
    if (!exhibit || state.open) return;
    setOpen(exhibit.slug);
    click();
    rememberExhibit(exhibit.slug);
    speak(exhibit.summary, lang);
  };
  const close = () => {
    if (!getMuseumState().open) return;
    stopGuide();
    setOpen(null);
    click();
  };

  const startDoor = () => {
    if (getMuseumState().phase !== "corridor") return;
    setPhase("door");
    speak(labels.guide.door, lang);
  };
  const begin = () => {
    unlockAudio(muted);
    unlockSpeech();
    whoosh(fall);
    setPhase("intro");
  };
  const land = () => {
    const current = getMuseumState().phase;
    if (current !== "intro" && current !== "start") return;
    setPhase("corridor");
    speak(labels.guide.welcome, lang);
  };
  const skipIntro = () => {
    unlockAudio(muted);
    unlockSpeech();
    land();
  };
  const finish = () => {
    if (getMuseumState().phase !== "space") return;
    stopGuide();
    setPhase("ending");
  };
  const revisit = () => {
    stopGuide();
    resetMuseum();
    resetMemory();
    whoosh(fall);
    setPhase("intro");
  };
  const skip = () => {
    const current = getMuseumState().phase;
    if (current === "door") setPhase("space");
    if (current === "intro") land();
  };

  useControls({ onEnter: enter, onClose: close, onSkip: skip });

  return (
    <div className="fixed inset-0 bg-void">
      <Canvas
        aria-hidden
        frameloop={visible ? "always" : "never"}
        dpr={[1, quality.maxDpr[tier]]}
        performance={{ min: quality.minPerformance }}
        gl={{ antialias: false, powerPreference: "high-performance", stencil: false }}
        camera={{ fov: camera.fov, near: camera.near, far: camera.far }}
      >
        <PerformanceMonitor bounds={() => [quality.fpsDecline, quality.fpsIncline]} onDecline={() => setTier("low")} />
        <AdaptiveDpr pixelated />
        <Suspense fallback={null}>
          <MuseumScene
            exhibits={exhibits}
            stops={stops}
            tier={tier}
            reducedMotion={reducedMotion}
            labels={labels}
            models={models}
            opened={opened}
            onDoor={startDoor}
            onPortal={finish}
            onLanded={land}
          />
        </Suspense>
      </Canvas>
      {(phase === "corridor" || phase === "door" || phase === "space") && (
        <Hud lang={lang} labels={labels} phase={phase} year={year} near={find(near)} open={Boolean(opened)} onEnter={enter} onSkip={skip} />
      )}
      {phase === "intro" && <IntroOverlay />}
      {phase === "ending" && (
        <Ending
          lang={lang}
          exhibits={exhibits}
          labels={labels.ending}
          clockLabel={labels.clock}
          onRevisit={revisit}
          onSpeak={() => speak(labels.guide.ending, lang)}
        />
      )}
      <AnimatePresence>{phase === "start" && <StartScreen labels={labels.start} onBegin={begin} onSkip={skipIntro} />}</AnimatePresence>
      <AnimatePresence>
        {opened && <ExhibitPanel key={opened.slug} exhibit={opened} lang={lang} labels={labels} onClose={close} />}
      </AnimatePresence>
    </div>
  );
}
