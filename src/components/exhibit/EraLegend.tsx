const ERAS = [
  { range: "2006–2026", label: "History", note: "Documented and sourced", tone: "text-era-history border-era-history" },
  { range: "2026–2046", label: "Speculative", note: "Imagined, clearly labeled", tone: "text-era-future border-era-future" },
] as const;

export function EraLegend() {
  return (
    <dl className="grid gap-8 border-t border-line pt-6 sm:grid-cols-2">
      {ERAS.map((era) => (
        <div key={era.label} className={`border-l pl-4 ${era.tone}`}>
          <dt className="font-mono text-sm tabular-nums">{era.range}</dt>
          <dd className="mt-1 font-display text-2xl text-fg-0">{era.label}</dd>
          <dd className="text-sm text-fg-1">{era.note}</dd>
        </div>
      ))}
    </dl>
  );
}
