"use client";

import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { AnimatePresence, useReducedMotion } from "motion/react";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { ContactOverlay } from "@/components/museum/ContactOverlay";
import { ExhibitPanel, type PanelLabels } from "@/components/museum/ExhibitPanel";
import { speak, speakAll, stopGuide, unlockSpeech, useGuide } from "@/components/museum/guide";
import { HoloCard } from "@/components/museum/HoloCard";
import { Ending } from "@/components/museum/Ending";
import { Hud } from "@/components/museum/Hud";
import { StartScreen } from "@/components/museum/StartScreen";
import { rememberExhibit, resetMemory } from "@/components/museum/memory";
import type { ArtifactKind } from "@/config/artifacts";
import { camera, quality } from "@/config/museum";
import { buildStops, type MuseumExhibit } from "@/lib/corridor";
import { format, type Locale } from "@/lib/i18n";
import { click, setAmbience, setAudioMuted, unlockAudio } from "./audio";
import { detectTier, type Tier } from "./quality";
import { MuseumScene, type SceneLabels } from "./Scene";
import { getMuseumState, resetMuseum, setHolo, setOpen, setPhase, useMuseum } from "./store";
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
  const { phase, near, atDoor, year, open, holo } = useMuseum();
  const find = (slug: string | null) => exhibits.find((e) => e.slug === slug);
  const opened = find(open);
  const shown = find(holo);
  const { muted, speaking } = useGuide();
  const announced = useRef(new Set<string>());

  useEffect(() => setAudioMuted(muted), [muted]);

  useEffect(() => {
    const ambience = { corridor: "corridor", exit: "street", street: "street", abduction: "street", space: "space" } as const;
    setAmbience(phase in ambience ? ambience[phase as keyof typeof ambience] : "none");
  }, [phase]);

  // The guide's goodbye fades once the ship arrives.
  useEffect(() => {
    if (phase === "abduction") stopGuide();
  }, [phase]);

  // In space the AI names each record the first time the visitor swims up to it (unless someone is already speaking).
  useEffect(() => {
    if (phase !== "space" || !near || open || speaking || announced.current.has(near)) return;
    const exhibit = exhibits.find((e) => e.slug === near);
    if (!exhibit) return;
    announced.current.add(near);
    speak(format(labels.ai.announce, { year: exhibit.label, title: exhibit.title }), lang, { speaker: "ai" });
  }, [phase, near, open, speaking, exhibits, labels.ai.announce, lang]);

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
    if (state.atDoor && !state.open) return leave();
    const exhibit = find(state.near);
    if (!exhibit || state.open) return;
    setOpen(exhibit.slug);
    click();
    rememberExhibit(exhibit.slug);
    speak(exhibit.summary, lang, { speaker: getMuseumState().phase === "space" ? "ai" : "guide" });
  };
  const close = () => {
    const state = getMuseumState();
    if (!state.open && !state.holo) return;
    stopGuide();
    if (state.holo) setHolo(null);
    else setOpen(null);
    click();
  };
  const record = () => {
    const exhibit = find(getMuseumState().open);
    if (!exhibit) return;
    setHolo(exhibit.slug);
    click();
    speakAll(`${exhibit.title}. ${exhibit.summary} ${exhibit.body}`, lang, getMuseumState().phase === "space" ? "ai" : "guide");
  };

  function leave() {
    if (getMuseumState().phase !== "corridor") return;
    click();
    setPhase("exit");
    speak(labels.guide.exit, lang);
  }
  const contacted = () => {
    if (getMuseumState().phase !== "contact") return;
    stopGuide();
    setPhase("space");
  };
  const begin = () => {
    unlockAudio(muted);
    unlockSpeech();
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
    announced.current.clear();
    resetMuseum();
    resetMemory();
    setPhase("intro");
  };
  const skip = () => {
    const next = { exit: "street", street: "abduction", abduction: "contact" } as const;
    const current = getMuseumState().phase;
    if (current in next) setPhase(next[current as keyof typeof next]);
    if (current === "contact") contacted();
    if (current === "intro") land();
  };

  useControls({ onEnter: enter, onClose: close, onSkip: skip, onRecord: record, locked: Boolean(holo) });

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
            lang={lang}
            exhibits={exhibits}
            stops={stops}
            tier={tier}
            reducedMotion={reducedMotion}
            labels={labels}
            models={models}
            opened={opened}
            onDoor={leave}
            onPortal={finish}
            onLanded={land}
          />
        </Suspense>
      </Canvas>
      {(["corridor", "exit", "street", "abduction", "space"] as const).some((p) => p === phase) && (
        <Hud lang={lang} labels={labels} phase={phase} year={year} near={find(near)} atDoor={atDoor} open={Boolean(opened || shown)} onEnter={enter} onSkip={skip} />
      )}
      {phase === "contact" && <ContactOverlay lang={lang} labels={labels} onDone={contacted} onSkip={contacted} />}
      {phase === "ending" && (
        <Ending
          lang={lang}
          exhibits={exhibits}
          labels={{ ...labels.ending, sources: labels.sources }}
          clockLabel={labels.clock}
          onRevisit={revisit}
          onSpeak={() => speak(labels.guide.ending, lang)}
        />
      )}
      <AnimatePresence>{phase === "start" && <StartScreen lang={lang} labels={labels.start} languages={labels.languages} onBegin={begin} onSkip={skipIntro} />}</AnimatePresence>
      <AnimatePresence>
        {opened && <ExhibitPanel key={opened.slug} exhibit={opened} labels={labels} onClose={close} onRecord={record} />}
      </AnimatePresence>
      <AnimatePresence>{shown && <HoloCard key={shown.slug} exhibit={shown} labels={labels} onClose={close} />}</AnimatePresence>
    </div>
  );
}
