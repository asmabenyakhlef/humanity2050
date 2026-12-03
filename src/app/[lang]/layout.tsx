import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono, Sora } from "next/font/google";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/lib/i18n";
import { StageLoader } from "@/scenes/StageLoader";
import { getDictionary } from "@/server/dictionaries";
import { getTimelineNodes } from "@/server/queries/events";
import "../globals.css";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"] });
const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: { default: "HUMANITY 2050", template: "%s · HUMANITY 2050" },
    description: dict.meta.description,
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const [dict, nodes] = await Promise.all([getDictionary(lang), getTimelineNodes(lang)]);

  return (
    <html lang={lang} data-scroll-behavior="smooth" className={`${sora.variable} ${interTight.variable} ${jetbrains.variable}`}>
      <body>
        <StageLoader nodes={nodes} lang={lang} labels={dict.stage} />
        {children}
      </body>
    </html>
  );
}
