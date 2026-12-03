import type { Dictionary } from "@/server/dictionaries";

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-line bg-bg-0">
      <div className="shell flex flex-col gap-4 py-10 font-mono text-label uppercase text-fg-2 sm:flex-row sm:justify-between">
        <p>{dict.footer.rights}</p>
        <p className="max-w-reading normal-case tracking-normal">{dict.footer.note}</p>
      </div>
    </footer>
  );
}
