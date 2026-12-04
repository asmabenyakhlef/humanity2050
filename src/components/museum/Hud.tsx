"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { hud } from "@/config/museum";
import type { MuseumExhibit } from "@/lib/corridor";
import { format, type Locale } from "@/lib/i18n";
import { PRESENT_YEAR } from "@/lib/timeline";
import type { Phase } from "@/scenes/Museum/store";
import type { Dictionary } from "@/server/dictionaries";
import { Clock2046 } from "./Clock2046";
import { ControlsPanel } from "./ControlsPanel";
import { MuteToggle, Subtitles } from "./GuideHud";
import { MemoryBar } from "./MemoryBar";
import { TouchPad } from "./TouchPad";

export type HudLabels = Dictionary["museum"];

type Props = {
  lang: Locale;
  labels: HudLabels;
  phase: Phase;
  year: number;
  near: MuseumExhibit | undefined;
  open: boolean;
  onEnter: () => void;
  onSkip: () => void;
};

export function Hud({ lang, labels, phase, year, near, open, onEnter, onSkip }: Props) {
  const reduce = useReducedMotion();
  const tone = year > PRESENT_YEAR ? "text-era-future" : "text-era-history";
  const canEnter = Boolean(near) && !open;

  return (
    <div className={`pointer-events-none absolute inset-0 flex flex-col justify-between p-4 sm:p-8 ${open ? "bottom-1/2 sm:bottom-0 sm:right-(--container-md) lg:right-(--container-lg)" : ""}`}>
      <header className="flex items-start justify-between gap-6">
        <div>
          <p className="font-mono text-label uppercase text-fg-0">
            Humanity&nbsp;<span className="text-accent">2050</span>
          </p>
          <p className={`mt-2 font-mono text-h2 font-light tabular-nums ${tone}`}>
            <span className="sr-only">{labels.year} </span>
            {year > 0 ? year : ""}
          </p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Clock2046 lang={lang} label={labels.clock} />
          <MuteToggle labels={labels} />
        </div>
      </header>

      <p className="sr-only" aria-live="polite">
        {near ? format(labels.stop, { year: near.label, title: near.title }) : ""}
      </p>

      <footer className="flex flex-col items-center gap-4">
        <AnimatePresence>
          {canEnter && (
            <motion.button
              type="button"
              onClick={onEnter}
              initial={{ opacity: 0, y: reduce ? 0 : hud.shift }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? hud.reducedReveal : hud.reveal, ease: hud.ease }}
              className="pointer-events-auto flex min-h-11 items-center gap-3 font-mono text-label uppercase text-fg-0"
            >
              <kbd className="flex size-8 items-center justify-center rounded-label border border-fg-1 font-mono">{labels.enterKey}</kbd>
              <span aria-hidden>—</span>
              {labels.enter}
            </motion.button>
          )}
        </AnimatePresence>
        {phase === "door" && (
          <button type="button" onClick={onSkip} className="pointer-events-auto flex min-h-11 items-center font-mono text-label uppercase text-fg-1 hover:text-fg-0">
            {labels.skip}
          </button>
        )}
        {!open && phase !== "door" && (
          <div className="flex w-full items-end justify-between gap-4">
            <div className="hidden pointer-fine:block">
              <ControlsPanel labels={labels} />
            </div>
            <TouchPad labels={labels.touch} canEnter={canEnter} onEnter={onEnter} />
          </div>
        )}
        <Subtitles labels={labels} />
        <div className="w-full">
          <MemoryBar label={labels.memory} />
        </div>
      </footer>
    </div>
  );
}
