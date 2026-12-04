/**
 * Public-domain masterpieces hung in the museum (images in /public/art, from Wikimedia Commons, max 1024 px).
 * size: pixel size of the image (gives the canvas proportions). frame: gilt or black.
 */
export type Painting = {
  slug: string;
  title: { fr: string; en: string };
  artist: string;
  year: string;
  size: [number, number];
  frame: "gilt" | "black";
};

export const paintings: Painting[] = [
  { slug: "mona-lisa", title: { fr: "La Joconde", en: "Mona Lisa" }, artist: "Léonard de Vinci", year: "1503–1519", size: [687, 1024], frame: "gilt" },
  { slug: "starry-night", title: { fr: "La Nuit étoilée", en: "The Starry Night" }, artist: "Vincent van Gogh", year: "1889", size: [1024, 818], frame: "gilt" },
  { slug: "great-wave", title: { fr: "La Grande Vague de Kanagawa", en: "The Great Wave off Kanagawa" }, artist: "Katsushika Hokusai", year: "1831", size: [1024, 688], frame: "black" },
  { slug: "pearl-earring", title: { fr: "La Jeune Fille à la perle", en: "Girl with a Pearl Earring" }, artist: "Johannes Vermeer", year: "1665", size: [865, 1024], frame: "black" },
  { slug: "venus", title: { fr: "La Naissance de Vénus", en: "The Birth of Venus" }, artist: "Sandro Botticelli", year: "1485", size: [1024, 643], frame: "gilt" },
  { slug: "impression", title: { fr: "Impression, soleil levant", en: "Impression, Sunrise" }, artist: "Claude Monet", year: "1872", size: [1024, 794], frame: "gilt" },
  { slug: "kiss", title: { fr: "Le Baiser", en: "The Kiss" }, artist: "Gustav Klimt", year: "1908", size: [1023, 1024], frame: "gilt" },
  { slug: "liberty", title: { fr: "La Liberté guidant le peuple", en: "Liberty Leading the People" }, artist: "Eugène Delacroix", year: "1830", size: [1024, 822], frame: "gilt" },
  { slug: "scream", title: { fr: "Le Cri", en: "The Scream" }, artist: "Edvard Munch", year: "1893", size: [825, 1024], frame: "black" },
  { slug: "wanderer", title: { fr: "Le Voyageur contemplant une mer de nuages", en: "Wanderer above the Sea of Fog" }, artist: "Caspar David Friedrich", year: "1818", size: [800, 1024], frame: "black" },
  { slug: "grande-jatte", title: { fr: "Un dimanche après-midi à l’île de la Grande Jatte", en: "A Sunday on La Grande Jatte" }, artist: "Georges Seurat", year: "1884", size: [1024, 682], frame: "gilt" },
  { slug: "water-lilies", title: { fr: "Nymphéas", en: "Water Lilies" }, artist: "Claude Monet", year: "1906", size: [1024, 984], frame: "black" },
  { slug: "meninas", title: { fr: "Les Ménines", en: "Las Meninas" }, artist: "Diego Velázquez", year: "1656", size: [890, 1024], frame: "gilt" },
  { slug: "cafe-terrace", title: { fr: "Terrasse du café le soir", en: "Café Terrace at Night" }, artist: "Vincent van Gogh", year: "1888", size: [780, 1024], frame: "black" },
  { slug: "creation-adam", title: { fr: "La Création d’Adam", en: "The Creation of Adam" }, artist: "Michel-Ange", year: "1512", size: [1024, 465], frame: "gilt" },
  { slug: "sunflowers", title: { fr: "Les Tournesols", en: "Sunflowers" }, artist: "Vincent van Gogh", year: "1888", size: [812, 1024], frame: "gilt" },
  { slug: "hay-wain", title: { fr: "La Charrette de foin", en: "The Hay Wain" }, artist: "John Constable", year: "1821", size: [1024, 706], frame: "gilt" },
  { slug: "moulin", title: { fr: "Bal du moulin de la Galette", en: "Dance at Le Moulin de la Galette" }, artist: "Pierre-Auguste Renoir", year: "1876", size: [1024, 763], frame: "gilt" },
];

/** The two large canvases of the entrance hall. */
export const lobbyPaintings: Painting[] = [
  { slug: "night-watch", title: { fr: "La Ronde de nuit", en: "The Night Watch" }, artist: "Rembrandt", year: "1642", size: [1024, 858], frame: "black" },
  { slug: "athens", title: { fr: "L’École d’Athènes", en: "The School of Athens" }, artist: "Raphaël", year: "1509–1511", size: [1024, 794], frame: "black" },
];

export const hanging = { height: 1.35, maxWidth: 1.9, center: 2.05, frame: 0.07, depth: 0.05, caption: { width: 0.5, height: 0.16, gap: 0.18 }, lobbyHeight: 2.8 };
