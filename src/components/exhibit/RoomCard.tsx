import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { eraDot } from "@/lib/era";
import { format, localize, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/server/dictionaries";
import type { Room } from "@/server/queries/museum";
import { ExhibitionTypeTag } from "./ExhibitionTypeTag";

type Props = { room: Room; index: number; lang: Locale; dict: Dictionary; className?: string };

/** A room "door": large glass card with a gridded lintel, the whole card opens the room. */
export function RoomCard({ room, index, lang, dict, className = "" }: Props) {
  return (
    <GlassPanel as="article" interactive className={`flex flex-col overflow-hidden ${className}`}>
      <div aria-hidden className="cover-grid relative flex h-28 items-end justify-between border-b border-glass-border bg-accent-tint px-6 pb-4 lg:h-36 lg:px-8">
        <span className="font-display text-h1 font-extralight tabular-nums text-accent">{String(index).padStart(2, "0")}</span>
        <span className="flex gap-1.5 pb-2">
          {room.kinds.map((kind, k) => (
            <span key={k} className={`size-2 rounded-full ${eraDot[kind]}`} />
          ))}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6 lg:p-8">
        <ExhibitionTypeTag type={room.type} dict={dict} />
        <h3 className="font-display text-h3 text-fg-0">
          <Link
            href={`/${lang}/exhibitions/${room.slug}`}
            className="transition-colors after:absolute after:inset-0 after:rounded-panel hover:text-accent"
          >
            {localize(room.title, lang)}
          </Link>
        </h3>
        <p className="max-w-reading text-fg-1">{localize(room.summary, lang)}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-line pt-4 font-mono text-label uppercase text-fg-2">
          <dl className="flex flex-wrap gap-x-8 gap-y-2">
            <div className="flex gap-2">
              <dt className="sr-only">{dict.home.archive.total}</dt>
              <dd>{format(dict.home.exhibitions.records, { count: room.count })}</dd>
            </div>
            {room.years && (
              <div className="flex gap-2">
                <dt>{dict.rooms.years}</dt>
                <dd className="tabular-nums text-fg-1">
                  {room.years.from}–{room.years.to}
                </dd>
              </div>
            )}
          </dl>
          <span aria-hidden className="ml-auto text-accent">
            {dict.rooms.enter} →
          </span>
        </div>
      </div>
    </GlassPanel>
  );
}
