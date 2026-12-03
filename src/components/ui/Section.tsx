import type { ReactNode } from "react";

type SectionProps = { id: string; index: string; eyebrow: string; title: string; children: ReactNode };

/** Numbered exhibition section: mono index + eyebrow on the left, display title on the right. Transparent: the layered page background shows through. */
export function Section({ id, index, eyebrow, title, children }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-16 border-t border-line py-20 lg:py-28">
      <div className="shell">
        <header className="reveal-on-scroll mb-12 grid gap-4 lg:mb-16 lg:grid-cols-12 lg:gap-12">
          <p className="font-mono text-label uppercase text-fg-2 lg:col-span-3 lg:pt-3">
            <span className="text-accent">{index}</span> — {eyebrow}
          </p>
          <h2 id={headingId} className="max-w-reading font-display text-h2 font-light text-fg-0 lg:col-span-9">
            {title}
          </h2>
        </header>
        {children}
      </div>
    </section>
  );
}
