import { Reveal } from "@/components/ui/Reveal";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/server/dictionaries";
import { SearchForm } from "./SearchForm";

/** Transparent so the 3D stage (rendered behind, in the root layout) shows through. */
export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="hero-title" className="min-h-hero flex flex-col">
      <div className="shell flex flex-1 flex-col justify-between gap-16 pb-10 pt-16 lg:pt-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-10">
            <p className="font-mono text-label uppercase text-fg-1">{dict.home.eyebrow}</p>
            <h1 id="hero-title" className="mt-6 font-display text-display text-balance text-fg-0">
              {dict.home.title}
            </h1>
          </Reveal>
          <Reveal delay={0.15} className="flex flex-col gap-10 lg:col-span-6 lg:col-start-7">
            <p className="max-w-reading text-lede text-fg-1">{dict.home.lede}</p>
            <SearchForm lang={lang} dict={dict} id="hero-search" />
          </Reveal>
        </div>
        <a
          href="#timeline"
          className="inline-flex min-h-11 items-center gap-3 self-start font-mono text-label uppercase text-fg-1 transition-colors hover:text-fg-0"
        >
          <span aria-hidden>↓</span> {dict.nav.timeline}
        </a>
      </div>
    </section>
  );
}
