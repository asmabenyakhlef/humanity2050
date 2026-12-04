"use client";

import { useSyncExternalStore } from "react";
import { hud } from "@/config/museum";
import { format, type Locale } from "@/lib/i18n";
import { LAST_YEAR } from "@/lib/timeline";

const subscribe = (onTick: () => void) => {
  const id = setInterval(onTick, hud.clockTick);
  return () => clearInterval(id);
};
const tick = () => Math.floor(Date.now() / hud.clockTick);

export function Clock2046({ lang, label, year = LAST_YEAR }: { lang: Locale; label: string; year?: number }) {
  const now = useSyncExternalStore(subscribe, tick, () => 0);
  if (!now) return null;
  const date = new Date(now * hud.clockTick);
  date.setFullYear(year);
  const day = new Intl.DateTimeFormat(lang, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(date);
  const time = new Intl.DateTimeFormat(lang, { hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(date);

  return (
    <p className="text-right font-mono tabular-nums">
      <span className="sr-only">{format(label, { year })} </span>
      <time dateTime={date.toISOString()} className="block text-h3 font-light text-era-future">
        {time}
      </time>
      <span className="block text-label uppercase text-fg-2">{day}</span>
    </p>
  );
}
