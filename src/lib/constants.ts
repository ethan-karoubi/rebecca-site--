/** Toutes les informations modifiables du site, centralisées ici. */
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
  hours: ["Mardi : 9h30 – 18h30", "Mercredi : 9h30 – 18h30", "Jeudi : 9h30 – 18h30"],
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/",
  mapEmbed: "https://www.google.com/maps?q=Rue+San+Martin+8,+Katamon,+Jerusalem&output=embed",
};

export const whatsappLink = (text = "Bonjour, je souhaite prendre rendez-vous") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

/** Lien WhatsApp pré-rempli pour la réservation d'une prestation précise. */
export const reservationLink = (title: string) =>
  whatsappLink(`Bonjour, j'aurais aimé plus d'informations /reserver ${title}`);

export const NAV = [
  { to: "/", label: "Accueil" },
  { to: "/a-propos", label: "À propos" },
  { to: "/prestations", label: "Mes prestations" },
  { to: "/contact", label: "Contact" },
] as const;

export const IMAGES = { hero, portrait, acupuncture, herbs };

export const SPECIALITES = [
  { icon: "Moon", title: "Santé hormonale", text: "SOPK, endométriose, SPM, cycles irréguliers." },
  { icon: "Activity", title: "Santé métabolique", text: "Soutien de l'équilibre glycémique." },
  { icon: "Leaf", title: "Santé digestive", text: "Troubles gastriques et inconfort digestif." },
  { icon: "Feather", title: "Douleurs chroniques et fatigue", text: "Fibromyalgie, tensions et stress." },
  { icon: "Droplets", title: "Drainage lymphatique", text: "Favoriser la circulation et la légèreté." },
  { icon: "Baby", title: "Grossesse et post-partum", text: "Un accompagnement doux à chaque étape." },
] as const;

export const OUTILS = ["Acupuncture", "Ventouses", "Tuina", "Phytothérapie", "Nutrition", "Coaching en hygiène de vie"];

export const METHODE = [
  { title: "Écoute et bilan complet", text: "Un temps d'échange approfondi sur votre histoire, votre mode de vie et vos symptômes." },
  { title: "Compréhension de la cause", text: "Identifier l'origine du déséquilibre selon la lecture de la médecine chinoise." },
  { title: "Protocole personnalisé", text: "Des soins et conseils choisis pour vous, adaptés à votre rythme." },
  { title: "Suivi et ajustements", text: "Nous faisons évoluer l'accompagnement au fil de vos ressentis." },
];

export const TEMOIGNAGES = [
  { name: "Claire, 34 ans", text: "[TÉMOIGNAGE À REMPLACER] Une écoute rare et des séances qui m'ont aidée à retrouver un cycle plus serein." },
  { name: "Sophie, 41 ans", text: "[TÉMOIGNAGE À REMPLACER] J'ai enfin compris mon corps. Je me sens plus énergique et apaisée." },
  { name: "Inès, 29 ans", text: "[TÉMOIGNAGE À REMPLACER] Un accompagnement précieux pendant ma grossesse, tout en douceur." },
];

export const PRESTATIONS: {
  title: string;
  image: string;
  desc: string;
  duration: string;
  ideal: string;
}[] = [
  { title: "Acupuncture", image: acupuncture, desc: "Par la pose de fines aiguilles stériles sur des points précis, l'acupuncture vise à rétablir la libre circulation de l'énergie et à soutenir l'équilibre global du corps.", duration: "Durée : 1h", ideal: "troubles du cycle, stress, sommeil, douleurs." },
  { title: "Ventouses", image: ventouses, desc: "Posées sur la peau, les ventouses créent une légère aspiration qui favorise la circulation et aide à relâcher les tensions musculaires profondes.", duration: "Durée : 20 min à 45 min", ideal: "tensions dorsales, fatigue, récupération." },
  { title: "Tuina (massage thérapeutique chinois)", image: hero, desc: "Un massage énergétique profond qui travaille sur les méridiens pour soulager les tensions et accompagner le corps vers plus de détente.", duration: "Durée : 30 min à 1h", ideal: "douleurs chroniques, stress, raideurs." },
  { title: "Phytothérapie", image: phytotherapie, desc: "Des formules de plantes issues de la pharmacopée chinoise, choisies selon votre terrain, pour prolonger les bienfaits des séances au quotidien.", duration: "Durée : 6/7", ideal: "équilibre hormonal, digestion, vitalité." },
  { title: "Nutrition", image: herbs, desc: "Des conseils alimentaires inspirés de la diététique chinoise, simples et adaptés à vos goûts, pour nourrir votre énergie en profondeur.", duration: '', ideal: "digestion, glycémie, fatigue." },
  { title: "Coaching nutritionnelle  en hygiène de vie.", image: herbs, desc: "Sommeil, rythme, mouvement, gestion du stress : nous construisons ensemble des habitudes durables et réalistes.\nRéaliation en présentiel et a distance.", duration: '', ideal: "stress, sommeil, envie de changement." },
  { title: "Drainage lymphatique", image: drainage, desc: "Des manœuvres douces et rythmées pour soutenir la circulation lymphatique et favoriser une sensation de légèreté.", duration: "Durée : 45 min à 1h30", ideal: "jambes lourdes, rétention d'eau." },
  { title: "Accompagnement grossesse et post-partum", image: grossesse, desc: "Un suivi bienveillant pour soutenir votre bien-être pendant la grossesse puis accompagner la récupération après l'accouchement.", duration: 'Durée : 6/7', ideal: "nausées, fatigue, récupération post-natale." },
  { title: "Auriculothérapie", image: auriculo, desc: "Des aiguilles très fines sont posées sur des points précis de l'oreille, réflexes des organes du corps. Ce soin doux apaise le système nerveux et accompagne votre rééquilibrage. Je pratique aussi le protocole Nada, un protocole de cinq points utilisé pour le stress et les addictions.", duration: "Durée : 30 min à 1h", ideal: "stress, perte de poids, protocole Nada." },
];

export const FAQ = [
  { q: "Comment se déroule une première séance ?", a: "La première séance dure environ 1h30. Elle commence par un bilan approfondi (antécédents, mode de vie, observation du pouls et de la langue), suivi d'un premier soin adapté." },
  { q: "L'acupuncture fait-elle mal ?", a: "Les aiguilles sont très fines. Vous pouvez ressentir un léger picotement ou une sensation de chaleur, généralement bien tolérés et rapidement oubliés." },
  { q: "Combien de séances faut-il ?", a: "Cela dépend de votre situation. Un premier bilan est souvent fait après 3 à 4 séances, puis le rythme est ajusté ensemble." },
  { q: "Est-ce compatible avec un suivi médical ?", a: "Oui. La médecine chinoise est complémentaire et ne remplace jamais un avis ou un traitement médical. Je vous encourage à poursuivre votre suivi." },
  { q: "Peut-on consulter enceinte ?", a: "Oui, avec des protocoles spécifiques et adaptés à chaque trimestre, dans le respect de votre suivi obstétrical." },
  { q: "Comment fonctionne la consultation à distance ?", a: "Par visioconférence, pour les bilans, la nutrition, la phytothérapie et le coaching. Les soins manuels se font au cabinet." },
];

export const MOTIFS = ["Première consultation", "Acupuncture", "Tuina", "Nutrition / phytothérapie", "Grossesse / post-partum", "Consultation à distance", "Autre"];
