"use client";

import { useState } from "react";

type Labels = {
  controlsTitle: string;
  showControls: string;
  hideControls: string;
  controlsList: { keys: string; action: string }[];
};

const toggle = "flex min-h-11 items-center font-mono text-label uppercase text-fg-1 hover:text-fg-0";

export function ControlsPanel({ labels }: { labels: Labels }) {
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <button type="button" className={`pointer-events-auto ${toggle}`} onClick={() => setOpen(true)} aria-expanded={false}>
        {labels.showControls}
      </button>
    );
  }

  return (
    <section aria-label={labels.controlsTitle} className="pointer-events-auto border-l border-line pl-4">
      <div className="flex items-center justify-between gap-6">
        <h2 className="font-mono text-label uppercase text-fg-0">{labels.controlsTitle}</h2>
        <button type="button" className={toggle} onClick={() => setOpen(false)} aria-expanded>
          {labels.hideControls}
        </button>
      </div>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-1 font-mono text-label text-fg-2">
        {labels.controlsList.map(({ keys, action }) => (
          <div key={keys} className="contents">
            <dt className="text-fg-1">{keys}</dt>
            <dd>{action}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
