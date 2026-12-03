import type { EventKind } from "@/schemas/event";

/** Full class strings per era (kept literal so Tailwind can see them). */
export const eraText: Record<EventKind, string> = {
  historical: "text-era-history",
  speculative: "text-era-future",
};

export const eraBorder: Record<EventKind, string> = {
  historical: "border-era-history",
  speculative: "border-era-future border-dashed",
};

/** Timeline dot: solid for documented history, hollow for speculation. */
export const eraDot: Record<EventKind, string> = {
  historical: "bg-era-history",
  speculative: "border border-era-future bg-bg-0",
};

/** Vertical era marker on the left edge of a glass panel: solid amber vs dashed cyan. */
export const eraBar: Record<EventKind, string> = {
  historical: "before:w-0.5 before:bg-era-history",
  speculative: "before:w-0 before:border-l-2 before:border-dashed before:border-era-future",
};
