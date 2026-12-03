"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

export type NavItem = { href: string; label: string };
type Labels = { mainNav: string; menu: string; close: string; language: string };

export function SiteNav({ items, lang, labels }: { items: NavItem[]; lang: Locale; labels: Labels }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = (
    <ul className="flex flex-col lg:flex-row lg:items-center lg:gap-6 xl:gap-8">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            onClick={() => setOpen(false)}
            aria-current={pathname === item.href ? "page" : undefined}
            className="flex min-h-11 items-center border-b border-line text-lede text-fg-1 transition-colors hover:text-accent aria-[current=page]:text-accent lg:border-0 lg:text-sm"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <nav aria-label={labels.mainNav} className="flex items-center gap-4 lg:gap-10">
      <div className="hidden lg:block">{links}</div>
      <LanguageSwitcher lang={lang} label={labels.language} />
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-11 items-center rounded-label border border-glass-border px-4 font-mono text-label uppercase text-fg-0 lg:hidden"
      >
        {open ? labels.close : labels.menu}
      </button>
      <div id="mobile-menu" hidden={!open} className="absolute inset-x-0 top-16 border-b border-glass-border bg-glass-strong backdrop-blur-glass lg:hidden">
        <div className="shell pb-8 pt-2">{links}</div>
      </div>
    </nav>
  );
}
