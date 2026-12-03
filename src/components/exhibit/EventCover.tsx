import Image from "next/image";
import { yearOf } from "@/lib/date";
import { eraText } from "@/lib/era";
import { localize, type Locale } from "@/lib/i18n";
import type { MuseumEvent } from "@/schemas/event";
import type { Dictionary } from "@/server/dictionaries";

const tint = { historical: "bg-era-history-tint", speculative: "bg-era-future-tint" } as const;

/** Cover image slot: the first media item, or a quiet holographic placeholder until one is licensed. */
export function EventCover({ event, lang, dict, className = "" }: { event: MuseumEvent; lang: Locale; dict: Dictionary; className?: string }) {
  const media = event.media?.[0];
  const frame = "relative aspect-video overflow-hidden rounded-panel border border-glass-border";

  if (media) {
    return (
      <figure className={className}>
        <div className={frame}>
          <Image src={media.src} alt={localize(media.alt, lang)} fill unoptimized sizes="(min-width: 64rem) 66vw, 100vw" className="object-cover" />
        </div>
        <figcaption className="mt-2 font-mono text-label text-fg-2">{media.credit} · {media.license}</figcaption>
      </figure>
    );
  }

  const speculative = event.kind === "speculative";
  return (
    <div className={`${frame} cover-grid ${tint[event.kind]} ${className}`}>
      <span aria-hidden className="absolute left-4 top-4 size-6 border-l border-t border-accent" />
      <span aria-hidden className="absolute bottom-4 right-4 size-6 border-b border-r border-accent" />
      <span
        aria-hidden
        className={`absolute inset-0 flex items-center justify-center font-display text-display font-extralight tabular-nums opacity-25 ${eraText[event.kind]}`}
      >
        {yearOf(event.date)}
      </span>
      <p className="absolute bottom-4 left-4 right-14 font-mono text-label uppercase text-fg-2">
        {speculative ? dict.event.coverSpeculative : dict.event.coverPending}
      </p>
    </div>
  );
}
