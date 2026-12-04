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
    <section aria-label={labels.controlsTitle} className="pointer-events-auto rounded-label bg-void/70 px-4 py-2">
      <div className="flex items-center gap-6">
        <h2 className="font-mono text-label uppercase text-fg-0">{labels.controlsTitle}</h2>
        <button type="button" className={toggle} onClick={() => setOpen(false)} aria-expanded>
          {labels.hideControls}
        </button>
      </div>
      <dl className="flex flex-col gap-1 font-mono text-label text-fg-1">
        {labels.controlsList.map(({ keys, action }) => (
          <div key={keys} className="flex gap-6">
            <dt className="w-40 shrink-0 text-fg-0">{keys}</dt>
            <dd>{action}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
