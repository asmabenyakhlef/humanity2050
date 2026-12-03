import type { MuseumEventInput } from "@/schemas/event";

export const events2006: MuseumEventInput[] = [
  {
    slug: "2006-induced-pluripotent-stem-cells",
    kind: "historical",
    status: "verified",
    date: "2006-08",
    title: { en: "Adult cells reprogrammed into stem cells", fr: "Des cellules adultes reprogrammées en cellules souches" },
    summary: {
      en: "Researchers in Kyoto showed that mature mouse cells could be reprogrammed into stem cells able to become many cell types.",
      fr: "À Kyoto, des chercheurs montrent que des cellules matures de souris peuvent être reprogrammées en cellules souches capables de devenir de nombreux types cellulaires.",
    },
    body: {
      en: "In August 2006, researchers at Kyoto University reported in the journal Cell that introducing a small set of genes into mature mouse cells turned them into induced pluripotent stem cells, known as iPS cells. Like embryonic stem cells, these cells could develop into many tissue types, yet they did not require embryos. The team announced human iPS cells in November 2007. The method gave laboratories a new way to study diseases using patients’ own cells and to explore future cell therapies.",
      fr: "En août 2006, des chercheurs de l’université de Kyoto rapportent dans la revue Cell qu’en introduisant un petit ensemble de gènes dans des cellules matures de souris, on les transforme en cellules souches pluripotentes induites, dites cellules iPS. Comme les cellules souches embryonnaires, elles peuvent donner de nombreux types de tissus, sans recourir à des embryons. L’équipe annonce des cellules iPS humaines en novembre 2007. La méthode offre aux laboratoires un nouveau moyen d’étudier les maladies à partir des cellules des patients et d’explorer de futures thérapies cellulaires.",
    },
    domains: ["science", "health"],
    regions: ["JP", "global"],
    confidence: "established",
    sources: [
      {
        title: "Induction of Pluripotent Stem Cells from Mouse Embryonic and Adult Fibroblast Cultures by Defined Factors",
        publisher: "Cell",
        url: "https://doi.org/10.1016/j.cell.2006.07.024",
        date: "2006-08",
        accessed: "2026-12-03",
      },
      {
        title: "What are iPS cells?",
        publisher: "Center for iPS Cell Research and Application (CiRA), Kyoto University",
        url: "https://www.cira.kyoto-u.ac.jp/e/faq/faq_ips.html",
        accessed: "2026-12-03",
      },
    ],
  },
];
