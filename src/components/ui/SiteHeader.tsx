import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/server/dictionaries";
import { SiteNav } from "./SiteNav";

export function SiteHeader({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const items = [
    { href: `/${lang}/timeline`, label: dict.nav.timeline },
    { href: `/${lang}#discoveries`, label: dict.nav.discoveries },
    { href: `/${lang}/exhibitions`, label: dict.nav.exhibitions },
    { href: `/${lang}/tour`, label: dict.nav.tour },
    { href: `/${lang}/archive`, label: dict.nav.archive },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-glass-border bg-glass-strong backdrop-blur-glass">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link href={`/${lang}`} className="flex min-h-11 items-center font-mono text-label uppercase text-fg-0">
          Humanity&nbsp;<span className="text-accent">2050</span>
        </Link>
        <SiteNav items={items} lang={lang} labels={dict.a11y} />
      </div>
    </header>
  );
}
