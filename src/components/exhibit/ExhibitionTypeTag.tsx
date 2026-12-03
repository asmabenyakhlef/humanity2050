import type { ExhibitionType } from "@/schemas/exhibition";
import type { Dictionary } from "@/server/dictionaries";

const tone: Record<ExhibitionType, string> = {
  permanent: "border-accent text-accent",
  temporary: "border-dashed border-violet text-violet",
};

/** Permanent collection (solid cyan) vs temporary exhibition (dashed violet). */
export function ExhibitionTypeTag({ type, dict }: { type: ExhibitionType; dict: Dictionary }) {
  return (
    <span className={`inline-flex self-start rounded-label border px-2 py-0.5 font-mono text-label uppercase ${tone[type]}`}>
      {dict.exhibition[type]}
    </span>
  );
}
