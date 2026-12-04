"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { hud } from "@/config/museum";
import type { MuseumExhibit } from "@/lib/corridor";
import type { Domain, EventKind } from "@/schemas/event";
import type { HudLabels } from "./Hud";

export type PanelLabels = HudLabels & { kind: Record<EventKind, string>; domains: Record<Domain, string> };

type Props = { exhibit: MuseumExhibit; labels: PanelLabels; onClose: () => void; onRecord: () => void };

const heading = "font-mono text-label uppercase text-fg-2";

export function ExhibitPanel({ exhibit, labels, onClose, onRecord }: Props) {
  const reduce = useReducedMotion();
  const title = useRef<HTMLHeadingElement>(null);
  const tone = exhibit.kind === "historical" ? "text-era-history border-era-history" : "text-era-future border-era-future border-dashed";

  useEffect(() => title.current?.focus(), [exhibit.slug]);

  return (
    <motion.aside
      aria-labelledby="exhibit-title"
      initial={reduce ? { opacity: 0 } : { x: "100%" }}
      animate={reduce ? { opacity: 1 } : { x: 0 }}
      exit={reduce ? { opacity: 0 } : { x: "100%" }}
      transition={{ duration: reduce ? hud.reducedReveal : hud.panel, ease: hud.ease }}
      className="absolute inset-x-0 bottom-0 z-20 flex h-1/2 flex-col overflow-y-auto border-t border-line bg-void px-6 py-8 sm:inset-y-0 sm:left-auto sm:right-0 sm:h-auto sm:w-full sm:max-w-md sm:border-t-0 sm:border-l sm:px-10 lg:max-w-lg"
    >
      <div className="flex items-start justify-between gap-6">
        <p className={`border-l-2 pl-3 font-mono text-label uppercase ${tone}`}>
          {labels.kind[exhibit.kind]} · <time dateTime={exhibit.date}>{exhibit.dateLabel}</time>
        </p>
        <button
          type="button"
          onClick={onClose}
          className="flex min-h-11 shrink-0 items-center gap-2 font-mono text-label uppercase text-fg-1 hover:text-fg-0"
        >
          {labels.close}
          <kbd className="rounded-label border border-line-strong px-1.5 font-mono">{labels.closeKey}</kbd>
        </button>
      </div>

      <h2 id="exhibit-title" ref={title} tabIndex={-1} className="mt-8 font-display text-h2 font-light text-fg-0 outline-none">
        {exhibit.title}
      </h2>
      <p className="mt-6 text-lede text-fg-0">{exhibit.summary}</p>
      <div className="mt-6 flex flex-col gap-4 text-body text-fg-1">
        {exhibit.body.split(/\n{2,}/).map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <h3 className={`mt-10 ${heading}`}>{labels.domainsTitle}</h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {exhibit.domains.map((domain) => (
          <li key={domain} className="rounded-label border border-line-strong px-2 py-1 font-mono text-label uppercase text-fg-1">
            {labels.domains[domain]}
          </li>
        ))}
      </ul>

      <h3 className={`mt-10 ${heading}`}>{labels.sources}</h3>
      <ol className="mt-3 flex flex-col gap-3">
        {exhibit.sources.map((source) => (
          <li key={source.url} className="text-body">
            <a href={source.url} target="_blank" rel="noreferrer" className="text-fg-0 underline decoration-line-strong underline-offset-4 hover:decoration-fg-0">
              {source.title}
            </a>
            <span className="block font-mono text-label text-fg-2">{source.publisher}</span>
          </li>
        ))}
      </ol>

      <button
        type="button"
        onClick={onRecord}
        className="mt-12 flex min-h-11 items-center justify-between border-t border-line pt-6 text-left font-mono text-label uppercase text-accent hover:text-fg-0"
      >
        {labels.openRecord}
        <kbd className="rounded-label border border-current px-1.5 font-mono">{labels.recordKey}</kbd>
      </button>
    </motion.aside>
  );
}
