import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RoomCard } from "@/components/exhibit/RoomCard";
import { isLocale } from "@/lib/i18n";
import { getDictionary } from "@/server/dictionaries";
import { getRooms } from "@/server/queries/museum";

export async function generateMetadata({ params }: PageProps<"/[lang]/exhibitions">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.rooms.title, description: dict.rooms.intro };
}

export default async function ExhibitionsPage({ params }: PageProps<"/[lang]/exhibitions">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const [dict, rooms] = await Promise.all([getDictionary(lang), getRooms()]);
  const groups = [
    { id: "permanent", title: dict.rooms.permanent, rooms: rooms.filter((r) => r.type === "permanent"), grid: "lg:grid-cols-2" },
    { id: "temporary", title: dict.rooms.temporary, rooms: rooms.filter((r) => r.type === "temporary"), grid: "lg:grid-cols-3" },
  ].filter((group) => group.rooms.length > 0);

  return (
    <div className="shell py-16 lg:py-24">
      <header className="grid gap-6 lg:grid-cols-12 lg:gap-12">
        <h1 className="font-display text-h1 font-light text-fg-0 lg:col-span-5">{dict.rooms.title}</h1>
        <div className="flex flex-col items-start gap-6 lg:col-span-6 lg:col-start-7 lg:pt-4">
          <p className="max-w-reading text-lede text-fg-1">{dict.rooms.intro}</p>
          <Link
            href={`/${lang}/tour`}
            className="inline-flex min-h-12 items-center gap-3 rounded-label border border-accent bg-accent-tint px-5 font-mono text-label uppercase text-accent transition-colors hover:bg-accent hover:text-bg-0"
          >
            {dict.tour.title} <span aria-hidden>→</span>
          </Link>
        </div>
      </header>

      {groups.map((group, g) => (
        <section key={group.id} aria-labelledby={`rooms-${group.id}`} className="mt-20 lg:mt-28">
          <h2 id={`rooms-${group.id}`} className="font-mono text-label uppercase text-fg-2">
            {group.title} <span className="tabular-nums text-accent">· {group.rooms.length}</span>
          </h2>
          <ol className={`mt-8 grid gap-6 ${group.grid}`}>
            {group.rooms.map((room, i) => (
              <li key={room.slug} className="flex">
                <RoomCard
                  room={room}
                  index={(g === 0 ? 0 : (groups[0]?.rooms.length ?? 0)) + i + 1}
                  lang={lang}
                  dict={dict}
                  className="reveal-on-scroll w-full"
                />
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
