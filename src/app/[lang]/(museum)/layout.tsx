import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { isLocale } from "@/lib/i18n";
import { getDictionary } from "@/server/dictionaries";

export default async function MuseumLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 bg-signal px-4 py-3 font-mono text-label uppercase text-bg-0 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {dict.a11y.skip}
      </a>
      <SiteHeader lang={lang} dict={dict} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter dict={dict} />
    </>
  );
}
