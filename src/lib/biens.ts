// Every bien below is copied from his own Facebook posts (read 2026-12-09).
// Nothing is added: fields he did not publish are simply absent.
import type { ImageMetadata } from "astro";

import s3a from "../assets/photos/s3-soukra-3.jpg";
import s3b from "../assets/photos/s3-soukra-1.jpg";
import s3c from "../assets/photos/s3-soukra-2.jpg";
import s3d from "../assets/photos/s3-soukra-4.jpg";
import s1a from "../assets/photos/s1-soukra-4.jpg";
import s1b from "../assets/photos/s1-soukra-1.jpg";
import s1c from "../assets/photos/s1-soukra-2.jpg";
import s1d from "../assets/photos/s1-soukra-5.jpg";
import s1e from "../assets/photos/s1-soukra-3.jpg";
import duplex from "../assets/photos/duplex-lac1-1.jpg";
import montfleury from "../assets/photos/montfleury-1.jpg";
import neuf from "../assets/photos/soukra-neuf-1.jpg";

export type Offre = "vente" | "location";

export interface Bien {
  ref: string;
  slug: string;
  titre: string;
  /** Short label for the frame, e.g. "S+3 · 127 m²". */
  resume: string;
  quartier: string;
  /** Neighbourhood key for filters. */
  zone: "La Soukra" | "Lac 1" | "Montfleury";
  type: "Appartement" | "Duplex" | "Étage de villa";
  offres: Offre[];
  /** Numeric prices (DT) for sorting and budget filters, same values as `prix`. */
  num: { vente?: number; location?: number };
  prix: { vente?: string; location?: string; note?: string };
  faits: [string, string][];
  description: string[];
  photos: { src: ImageMetadata; alt: string }[];
  video?: string;
}

export const biens: Bien[] = [
  {
    ref: "CL-01",
    zone: "La Soukra",
    type: "Appartement",
    num: { vente: 550000 },
    slug: "appartement-s3-la-soukra",
    titre: "Appartement S+3",
    resume: "127 m² · 1er étage",
    quartier: "La Soukra",
    offres: ["vente"],
    prix: { vente: "550 000 DT" },
    faits: [
      ["Type", "Appartement S+3"],
      ["Surface", "127 m²"],
      ["Étage", "1er étage"],
      ["Chambres", "3, dont une suite parentale"],
      ["Parking", "Place incluse"],
    ],
    description: [
      "Un bel appartement de 127 m² au 1er étage, avec de beaux espaces et un agencement fonctionnel.",
      "Un salon lumineux avec balcon, une cuisine spacieuse entièrement équipée avec séchoir, et trois chambres à coucher dont une suite parentale.",
    ],
    photos: [
      { src: s3a, alt: "Séjour lumineux avec grandes fenêtres et sol clair" },
      { src: s3b, alt: "Cuisine équipée aux façades claires et plan de travail noir" },
      { src: s3c, alt: "Cuisine ouverte avec accès au balcon" },
      { src: s3d, alt: "Salle d’eau avec vasque suspendue et sèche-serviettes" },
    ],
  },
  {
    ref: "CL-02",
    zone: "La Soukra",
    type: "Appartement",
    num: { vente: 230000, location: 1060 },
    slug: "appartement-s1-la-soukra",
    titre: "Appartement S+1",
    resume: "Parking sous-sol",
    quartier: "La Soukra",
    offres: ["location", "vente"],
    prix: { location: "1 060 DT / mois", vente: "230 000 DT" },
    faits: [
      ["Type", "Appartement S+1"],
      ["Offre", "Location ou vente"],
      ["Parking", "En sous-sol"],
    ],
    description: [
      "Un appartement S+1 à La Soukra, proposé à la location ou à la vente, avec parking en sous-sol.",
    ],
    photos: [
      { src: s1a, alt: "Pièce de vie avec cuisine équipée et sol imitation bois" },
      { src: s1b, alt: "Séjour avec rideaux voilage et lumière naturelle" },
      { src: s1c, alt: "Chambre avec grand placard intégré" },
      { src: s1d, alt: "Séjour climatisé avec plan en marbre" },
      { src: s1e, alt: "Salle d’eau avec douche vitrée et carrelage à motifs" },
    ],
  },
  {
    ref: "CL-03",
    zone: "Lac 1",
    type: "Duplex",
    num: { vente: 850000 },
    slug: "duplex-s3-jardin-lac-1",
    titre: "Duplex S+3 avec jardin",
    resume: "208 m² · jardin",
    quartier: "Lac 1",
    offres: ["vente"],
    prix: { vente: "850 000 DT" },
    faits: [
      ["Type", "Duplex S+3"],
      ["Surface couverte", "208 m²"],
      ["Terrain", "205 m²"],
      ["Extérieur", "Petit jardin"],
    ],
    description: ["Un duplex S+3 avec petit jardin, au Lac 1 : 208 m² couverts sur un terrain de 205 m²."],
    photos: [{ src: duplex, alt: "Façade blanche du duplex avec garage et végétation" }],
  },
  {
    ref: "CL-04",
    zone: "Montfleury",
    type: "Étage de villa",
    num: { location: 1350 },
    slug: "etage-de-villa-montfleury",
    titre: "Étage de villa rénové",
    resume: "Garage + jardin",
    quartier: "Montfleury, Tunis",
    offres: ["location"],
    prix: { location: "1 350 DT / mois", note: "négociable" },
    faits: [
      ["Type", "Étage de villa, entièrement rénové"],
      ["Chambres", "3, dont une suite parentale"],
      ["Cuisine", "Indépendante, bien équipée"],
      ["Séjour", "Grand salon, vue dégagée"],
      ["Extérieur", "Garage voiture et petit jardin"],
    ],
    description: [
      "Un très bel étage de villa entièrement rénové à Montfleury, dans un excellent emplacement.",
      "Trois chambres à coucher dont une suite parentale, une cuisine indépendante bien équipée, un grand salon avec vue dégagée, un garage et un petit jardin.",
    ],
    photos: [{ src: montfleury, alt: "Escalier extérieur en marbre menant à l’étage de la villa" }],
    video: "https://www.facebook.com/reel/1172952088405347/",
  },
  {
    ref: "CL-05",
    zone: "La Soukra",
    type: "Appartement",
    num: { location: 1850 },
    slug: "appartement-neuf-la-soukra",
    titre: "Appartement jamais habité",
    resume: "2 parkings · balcon",
    quartier: "La Soukra",
    offres: ["location"],
    prix: { location: "1 850 DT / mois" },
    faits: [
      ["Type", "Appartement, jamais habité"],
      ["Chambres", "Dont une suite parentale"],
      ["Parking", "Deux places + cellier"],
      ["Extérieur", "Balcon, vue dégagée"],
      ["Repère", "Derrière le restaurant La Closerie"],
    ],
    description: [
      "Un appartement jamais habité à La Soukra, derrière le restaurant La Closerie : suite parentale, balcon avec vue dégagée, deux places de parking et un cellier.",
    ],
    photos: [{ src: neuf, alt: "Balcon vitré avec vue dégagée sur la verdure" }],
    video: "https://www.facebook.com/reel/1674256294144826/",
  },
];

export const offreLabel: Record<Offre, string> = { vente: "À vendre", location: "À louer" };

/** Main price shown on the key tag. */
export const prixPrincipal = (b: Bien) => (b.offres[0] === "location" ? b.prix.location : b.prix.vente) ?? "";

export const waTexte = (b: Bien) =>
  `Bonjour, je suis intéressé(e) par le bien ${b.ref} (${b.titre}, ${b.quartier}). Est-il toujours disponible ?`;

export const zones = ["La Soukra", "Lac 1", "Montfleury"] as const;
export const types = ["Appartement", "Duplex", "Étage de villa"] as const;
export const parZone = (z: string) => biens.filter((b) => b.zone === z);
