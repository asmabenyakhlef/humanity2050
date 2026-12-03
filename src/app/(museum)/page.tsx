import { EraLegend } from "@/components/exhibit/EraLegend";
import { Reveal } from "@/components/ui/Reveal";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-page flex-col justify-between gap-16 px-4 py-6 sm:px-8 lg:px-12">
      <header className="flex items-baseline justify-between border-b border-line pb-4 font-mono text-xs uppercase tracking-widest text-fg-1">
        <span>Humanity 2050</span>
        <span>Foundation build</span>
      </header>

      <section aria-labelledby="intro-title" className="grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-9">
          <h1 id="intro-title" className="font-display text-display text-fg-0">
            The years that made us, and the ones we imagined.
          </h1>
        </Reveal>
        <Reveal delay={0.15} className="max-w-reading text-lede text-fg-1 lg:col-span-6 lg:col-start-7">
          <p>
            A museum seen from 2050. Walk through twenty years of documented history, then
            twenty years of possible futures — always marked as speculation.
          </p>
        </Reveal>
      </section>

      <footer>
        <EraLegend />
      </footer>
    </main>
  );
}
