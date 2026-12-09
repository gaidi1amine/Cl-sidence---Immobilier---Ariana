// Single source of truth for the business. Verified facts only
// (Facebook page "Clésidence Real Estate" and Google Maps, read 2026-12-05 / 2026-12-09).

export type Locale = "fr" | "ar";

export const site = {
  name: "Clésidence",
  nameAr: undefined as string | undefined,
  /** Verified: Facebook intro + every listing post. */
  phone: "25271271",
  /** Verified: the number answers on WhatsApp (conversation of 2026-12-09). */
  whatsapp: "25271271",
  email: undefined as string | undefined,
  /** Verified: Google Maps listing. */
  address: "15 Rue Fattouma Bourguiba, La Soukra",
  addressAr: undefined as string | undefined,
  city: "Ariana",
  mapsUrl: "https://maps.google.com/?cid=18103510229690601643",
  geo: undefined as { lat: number; lng: number } | undefined,
  hours: [] as string[],
  social: {
    facebook: "https://www.facebook.com/profile.php?id=100089125946617",
    instagram: undefined as string | undefined,
  },
  /** Verified: his own line under a post ("Clésidence .. votre clé vers l'essentiel") and on the shop sign. */
  slogan: "Votre clé vers l’essentiel",
  /** Verified on Google Maps, 2026-12-05. */
  google: { rating: "4,7", reviews: 15 },
  schemaType: "RealEstateAgent",
  isPreview: true,
};

export const intlPhone = (local: string) => `+216${local.replace(/\D/g, "").replace(/^216/, "")}`;

export const displayPhone = (local: string) =>
  local.replace(/\D/g, "").replace(/^216/, "").replace(/(\d{2})(\d{3})(\d{3})/, "$1 $2 $3");

export const waLink = (local: string, text?: string) =>
  `https://wa.me/${intlPhone(local).slice(1)}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");
