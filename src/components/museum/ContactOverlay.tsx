"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useEffectEvent, useState } from "react";
import { hud } from "@/config/museum";
import { contact } from "@/config/story";
import type { Locale } from "@/lib/i18n";
import { MuteToggle } from "./GuideHud";
import { speak } from "./guide";

type Labels = { mute: string; unmute: string; subtitles: string; skip: string; ai: { name: string; lines: string[] } };
type Props = { lang: Locale; labels: Labels; onDone: () => void; onSkip: () => void };

const first = 1.4;
const seconds = (text: string) => Math.min(Math.max(text.length * contact.perChar, contact.minLine), contact.maxLine);

/**
 * The AI speaks, one line at a time. Each line waits for its voice to finish (or, silent, for a reading time),
 * then a short pause; after the last line the journey to the future begins.
 */
export function ContactOverlay({ lang, labels, onDone, onSkip }: Props) {
  const reduce = useReducedMotion();
  const [line, setLine] = useState(-1);
  const lines = labels.ai.lines;
  const text = lines[line];
  const finish = useEffectEvent(onDone);

  useEffect(() => {
    if (line >= lines.length) {
      finish();
      return;
    }
    if (line < 0) {
      const wait = setTimeout(() => setLine(0), first * 1000);
      return () => clearTimeout(wait);
    }
    const current = lines[line] ?? "";
    let advanced = false;
    let pause: ReturnType<typeof setTimeout> | undefined;
    const advance = () => {
      if (advanced) return;
      advanced = true;
      pause = setTimeout(() => setLine((l) => l + 1), contact.pause * 1000);
    };
    const heard = speak(current, lang, { speaker: "ai", onEnd: advance });
    // If the voice never reports its end (some browsers), move on after a generous reading time anyway.
    const fallback = setTimeout(advance, (heard ? Math.min(seconds(current) * 2 + 1, contact.maxLine) : seconds(current)) * 1000);
    return () => {
      clearTimeout(fallback);
      if (pause) clearTimeout(pause);
    };
  }, [line, lines, lang]);

  return (
    <div className="hud-legible pointer-events-none absolute inset-0 flex flex-col items-center justify-between p-4 sm:p-8">
      <div className="flex w-full justify-end">
        <MuteToggle labels={labels} />
      </div>
      <div className="flex w-full max-w-reading flex-1 flex-col items-center justify-end gap-4 pb-6 text-center" aria-live="polite" aria-label={labels.subtitles}>
        <p className="font-mono text-label uppercase text-era-future">{labels.ai.name}</p>
        <AnimatePresence mode="wait">
          {text && (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: reduce ? 0 : hud.shift }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? hud.reducedReveal : hud.panel, ease: hud.ease }}
              className="font-display text-h2 font-light text-balance text-fg-0"
            >
              {text}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <button type="button" onClick={onSkip} className="pointer-events-auto flex min-h-11 items-center font-mono text-label uppercase text-fg-1 hover:text-fg-0">
        {labels.skip}
      </button>
    </div>
  );
}
