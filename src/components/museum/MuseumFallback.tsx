import Link from "next/link";
import type { MuseumExhibit } from "@/lib/corridor";
import type { Locale } from "@/lib/i18n";
import type { HudLabels } from "./LabHud";

type Props = { lang: Locale; exhibits: MuseumExhibit[]; labels: HudLabels };

export function MuseumFallback({ lang, exhibits, labels }: Props) {
  return (
    <div className="shell flex h-full flex-col justify-center gap-10 overflow-y-auto py-16">
      <p className="max-w-reading text-lede text-fg-1">{labels.noWebgl}</p>
      <ol className="flex flex-col gap-4">
        {exhibits.map((exhibit) => (
          <li key={exhibit.slug}>
            <Link href={`/${lang}/event/${exhibit.slug}`} className="flex min-h-11 items-baseline gap-6 hover:text-fg-0">
              <span className={`font-mono tabular-nums ${exhibit.kind === "historical" ? "text-era-history" : "text-era-future"}`}>
                {exhibit.label}
              </span>
              <span className="font-display text-h3 font-light text-fg-0">{exhibit.title}</span>
            </Link>
          </li>
        ))}
      </ol>
      <Link href={`/${lang}`} className="flex min-h-11 items-center font-mono text-label uppercase text-accent">
        {labels.classic}
      </Link>
    </div>
  );
}
