import { PRESENT_YEAR } from "@/lib/timeline";

/** The 2026 threshold: violet rule between documented history and speculation. */
export function PresentMarker({ label, note, className = "my-16" }: { label: string; note?: string; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <div className="flex items-center gap-4">
        <span aria-hidden className="h-px flex-1 bg-violet" />
        <p className="font-mono text-label uppercase tabular-nums text-violet">
          {PRESENT_YEAR} — {label}
        </p>
        <span aria-hidden className="h-px flex-1 bg-violet" />
      </div>
      {note && <p className="text-center text-sm text-fg-1">{note}</p>}
    </div>
  );
}
