import { Reveal } from "@/components/ui/Reveal";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/server/dictionaries";
import type { TimelineNode } from "@/server/queries/events";
import { SearchForm } from "./SearchForm";
import { TimelineNodeLinks } from "./TimelineNodeLinks";

type Props = { lang: Locale; dict: Dictionary; nodes: TimelineNode[] };

/** Transparent so the 3D stage (root layout, behind) shows through its empty lower-left area. */
export function Hero({ lang, dict, nodes }: Props) {
  return (
    <section aria-labelledby="hero-title" className="min-h-hero flex flex-col">
      <div className="shell flex flex-1 flex-col justify-between gap-16 pb-10 pt-16 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-10">
            <p className="font-mono text-label uppercase text-accent">{dict.home.eyebrow}</p>
            <h1 id="hero-title" className="mt-6 font-display text-display font-light text-balance text-fg-0">
              {dict.home.title}
            </h1>
          </Reveal>
          <Reveal delay={0.15} className="flex flex-col gap-10 lg:col-span-6 lg:col-start-7">
            <p className="max-w-reading text-lede text-fg-1">{dict.home.lede}</p>
            <SearchForm lang={lang} dict={dict} id="hero-search" />
          </Reveal>
        </div>
        <div className="lg:w-7/12">
          <TimelineNodeLinks
            nodes={nodes}
            lang={lang}
            label={dict.home.nodes}
            hint={dict.home.nodesHint}
            speculative={dict.kind.speculative}
          />
        </div>
      </div>
    </section>
  );
}
