"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { hud } from "@/config/museum";
import type { MuseumExhibit } from "@/lib/corridor";
import type { PanelLabels } from "./ExhibitPanel";

type Props = { exhibit: MuseumExhibit; labels: PanelLabels; onClose: () => void };

const heading = "font-mono text-label uppercase text-fg-2";

export function HoloCard({ exhibit, labels, onClose }: Props) {
  const reduce = useReducedMotion();
  const card = useRef<HTMLElement>(null);
  const tone = exhibit.kind === "historical" ? "text-era-history" : "text-era-future";

  useEffect(() => card.current?.focus(), [exhibit.slug]);

  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : hud.shift }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? hud.reducedReveal : hud.panel, ease: hud.ease }}
      className="absolute inset-x-0 bottom-0 z-20 flex h-1/2 p-4 sm:inset-y-0 sm:left-auto sm:right-0 sm:h-auto sm:w-full sm:max-w-md sm:p-6 lg:max-w-lg"
    >
      <section
        ref={card}
        tabIndex={0}
        aria-labelledby="holo-title"
        aria-roledescription={labels.hologram}
        className={`holo-card flex w-full flex-col overflow-y-auto overscroll-contain rounded-panel p-6 outline-none focus-visible:ring-2 focus-visible:ring-accent sm:p-8 ${tone}`}
      >
        <div className="flex items-start justify-between gap-6">
          <p className="font-mono text-label uppercase">
            {labels.hologram} · {labels.kind[exhibit.kind]} · <time dateTime={exhibit.date}>{exhibit.dateLabel}</time>
          </p>
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-11 shrink-0 items-center gap-2 font-mono text-label uppercase text-fg-1 hover:text-fg-0"
          >
            {labels.close}
            <kbd className="rounded-label border border-current px-1.5 font-mono">{labels.closeKey}</kbd>
          </button>
        </div>
        <h2 id="holo-title" className="mt-6 font-display text-h2 font-light text-fg-0">
          {exhibit.title}
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {exhibit.domains.map((domain) => (
            <li key={domain} className="rounded-label border border-current px-2 py-1 font-mono text-label uppercase">
              {labels.domains[domain]}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-lede text-fg-0">{exhibit.summary}</p>
        <div className="mt-6 flex flex-col gap-4 text-body text-fg-1">
          {exhibit.body.split(/\n{2,}/).map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        <h3 className={`mt-10 ${heading}`}>{labels.sources}</h3>
        <ol className="mt-3 flex flex-col gap-3">
          {exhibit.sources.map((source) => (
            <li key={source.url} className="text-body">
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="text-fg-0 underline decoration-line-strong underline-offset-4 hover:decoration-fg-0"
              >
                {source.title}
              </a>
              <span className="block font-mono text-label text-fg-2">{source.publisher}</span>
            </li>
          ))}
        </ol>
      </section>
    </motion.div>
  );
}
