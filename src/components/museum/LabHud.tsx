"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { hud } from "@/config/museum";
import type { Stop } from "@/lib/corridor";
import { format, type Locale } from "@/lib/i18n";
import { PRESENT_YEAR } from "@/lib/timeline";
import type { Dictionary } from "@/server/dictionaries";
import { Clock2046 } from "./Clock2046";
import { ControlsPanel } from "./ControlsPanel";
import { MuteToggle, Subtitles } from "./GuideHud";
import { MemoryBar } from "./MemoryBar";

export type HudLabels = Dictionary["museum"];

type Props = {
  lang: Locale;
  labels: HudLabels;
  stop: Stop | undefined;
  canEnter: boolean;
  atStart: boolean;
  atEnd: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onEnter: () => void;
};

const arrow =
  "pointer-events-auto flex size-11 items-center justify-center rounded-full border border-line-strong font-mono text-fg-1 transition-colors hover:border-fg-1 hover:text-fg-0 disabled:opacity-30";

function describe(stop: Stop | undefined, labels: HudLabels) {
  if (!stop) return { year: "", text: "", tone: "text-fg-1" };
  if (stop.type === "door") {
    return { year: String(PRESENT_YEAR), text: format(labels.stop, { year: PRESENT_YEAR, title: labels.here }), tone: "text-museum-present" };
  }
  const { exhibit } = stop;
  return {
    year: exhibit.label,
    text: format(labels.stop, { year: exhibit.label, title: exhibit.title }),
    tone: exhibit.kind === "historical" ? "text-era-history" : "text-era-future",
  };
}

export function LabHud({ lang, labels, stop, canEnter, atStart, atEnd, onPrevious, onNext, onEnter }: Props) {
  const reduce = useReducedMotion();
  const { year, text, tone } = describe(stop, labels);

  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4 sm:p-8">
      <header className="flex items-start justify-between gap-6">
        <div>
          <p className="font-mono text-label uppercase text-fg-0">
            Humanity&nbsp;<span className="text-accent">2050</span>
          </p>
          <p className={`mt-2 font-mono text-h2 font-light tabular-nums ${tone}`}>
            <span className="sr-only">{labels.year} </span>
            {year}
          </p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Clock2046 lang={lang} label={labels.clock} />
          <div className="flex flex-wrap items-center justify-end gap-x-6">
            <MuteToggle labels={labels} />
              <Link
              href={`/${lang}`}
              className="pointer-events-auto flex min-h-11 items-center font-mono text-label uppercase text-fg-1 underline-offset-4 hover:text-fg-0 hover:underline"
            >
              {labels.classic}
            </Link>
          </div>
        </div>
      </header>

      <p className="sr-only" aria-live="polite">
        {text}
      </p>

      <footer className="flex flex-col items-center gap-4">
        <Subtitles labels={labels} />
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
        <div className="flex w-full items-end justify-between gap-4">
          <div className="hidden sm:block">
            <ControlsPanel labels={labels} />
          </div>
          <nav aria-label={labels.region} className="ml-auto flex items-center gap-3">
            <button type="button" className={arrow} onClick={onPrevious} disabled={atStart} aria-label={labels.previous}>
              <span aria-hidden>←</span>
            </button>
            <button type="button" className={arrow} onClick={onNext} disabled={atEnd} aria-label={labels.next}>
              <span aria-hidden>→</span>
            </button>
          </nav>
        </div>
        <div className="w-full">
          <MemoryBar label={labels.memory} />
        </div>
      </footer>
    </div>
  );
}
