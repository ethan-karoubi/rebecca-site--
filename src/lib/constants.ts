/**
 * Informations modifiables du site qui ne dépendent pas de la langue
 * (coordonnées, liens, images, icônes).
 * Les textes affichés se trouvent dans src/lib/i18n/fr.ts et src/lib/i18n/he.ts.
 */
import acupuncture from "@/assets/acupuncture.jpg";
import auriculo from "@/assets/auriculo.jpg";
import drainage from "@/assets/drainage.jpg";
import grossesse from "@/assets/grossesse.jpg";
import herbs from "@/assets/herbs.jpg";
import hero from "@/assets/hero.jpg";
import phytotherapie from "@/assets/phytotherapie.jpg";
import portrait from "@/assets/portrait.jpg";
import ventouses from "@/assets/ventouses.jpg";

export const SITE = {
  name: "Rebecca Guedj",
  tagline: "Médecine chinoise · Santé au féminin",
  slogan: "Du symptôme à la cause",
  phone: "058 779 12 97",
  phoneHref: "tel:+972587791297",
  whatsapp: "972587791297", // format international sans + ni espaces
  email: "Rebeccaguedjmtc@gmail.com",
  address: "Rue San Martin 8, Katamon, Jérusalem",
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/",
  mapEmbed: "https://www.google.com/maps?q=Rue+San+Martin+8,+Katamon,+Jerusalem&output=embed",
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

/** Pages du menu. Les libellés sont dans le dictionnaire (clé `key`). */
export const NAV = [
  { to: "/", key: "home" },
  { to: "/a-propos", key: "about" },
  { to: "/prestations", key: "services" },
  { to: "/contact", key: "contact" },
] as const;

export const IMAGES = { hero, portrait, acupuncture, herbs };

/** Même ordre que `specialites` dans les dictionnaires. */
export const SPECIALITE_ICONS = ["Moon", "Activity", "Leaf", "Feather", "Droplets", "Baby"] as const;

/** Même ordre que `prestations` dans les dictionnaires. */
export const PRESTATION_IMAGES: string[] = [
  acupuncture,
  ventouses,
  hero,
  phytotherapie,
  herbs,
  herbs,
  drainage,
  grossesse,
  auriculo,
];
