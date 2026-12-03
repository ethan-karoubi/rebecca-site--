/**
 * Textes du site en français (langue par défaut).
 * La version hébraïque (he.ts) doit avoir exactement la même structure :
 * TypeScript signale toute clé manquante.
 */
import { SITE } from "@/lib/constants";

const legalSections: [string, string[]][] = [
  ["Éditrice du site", [
    `${SITE.name} – Praticienne en médecine traditionnelle chinoise.`,
    `Adresse du cabinet : ${SITE.address}.`,
    `Email : ${SITE.email}.`,
    "Numéro d'immatriculation de l'activité : [À COMPLÉTER].",
    `Directrice de la publication : ${SITE.name}.`,
  ]],
  ["Hébergement", ["[NOM ET ADRESSE DE L'HÉBERGEUR À COMPLÉTER]"]],
  ["Nature des prestations", [
    "Les prestations proposées (acupuncture, ventouses, Tuina, phytothérapie, nutrition, auriculothérapie, drainage lymphatique, coaching en hygiène de vie, accompagnement de la grossesse et du post-partum) relèvent de la médecine traditionnelle chinoise et d'une approche de bien-être. Elles ne constituent pas un acte médical.",
    "Elles ne remplacent ni un diagnostic, ni un avis, ni un traitement médical, et ne doivent jamais conduire à interrompre ou modifier un traitement en cours sans l'accord de votre médecin.",
  ]],
  ["Prescription médicale", [
    "Pour être reçue en consultation, chaque patiente doit se présenter avec une prescription de son médecin. Celle-ci permet d'assurer un accompagnement sûr, en lien avec votre suivi médical.",
    "Sans prescription, la praticienne se réserve le droit de reporter la consultation.",
  ]],
  ["Absence de promesse de résultat", [
    "Les informations présentées sur ce site ont une vocation informative. Les soins visent à accompagner, soulager et favoriser l'équilibre ; aucun résultat ou guérison n'est garanti et les effets varient d'une personne à l'autre.",
  ]],
  ["Propriété intellectuelle", [
    "L'ensemble du contenu du site (textes, photographies, illustrations, logo, charte graphique) est protégé par le droit d'auteur. Toute reproduction, représentation ou diffusion, totale ou partielle, sans l'autorisation écrite de l'éditrice est interdite.",
  ]],
  ["Données personnelles", [
    "Les informations que vous transmettez (nom, adresse email, téléphone, motif de la demande, message) sont utilisées uniquement pour répondre à votre demande et organiser votre rendez-vous. Elles ne sont ni vendues ni cédées à des tiers.",
    "Elles sont conservées le temps nécessaire au traitement de votre demande et au suivi de la relation, puis supprimées. [DURÉE DE CONSERVATION À CONFIRMER]",
    `Conformément à la réglementation applicable en matière de protection de la vie privée, vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Pour l'exercer, écrivez à ${SITE.email}.`,
  ]],
  ["Cookies et services tiers", [
    "Ce site ne dépose pas de cookies publicitaires. Certains services intégrés ou liés (carte Google Maps, WhatsApp, Facebook, Instagram) sont exploités par des tiers qui peuvent utiliser leurs propres cookies et sont soumis à leurs propres conditions d'utilisation.",
  ]],
  ["Liens externes", [
    "Le site peut contenir des liens vers d'autres sites. L'éditrice n'exerce aucun contrôle sur leur contenu et décline toute responsabilité à ce titre.",
  ]],
  ["Droit applicable", ["[DROIT APPLICABLE ET JURIDICTION COMPÉTENTE À CONFIRMER]"]],
];

export const fr = {
  /** Bouton de changement de langue (le drapeau affiché est celui de la langue actuelle). */
  switch: { aria: "Passer le site en hébreu (עברית)", title: "עברית" },
  skip: "Aller au contenu",

  site: {
    name: SITE.name,
    tagline: SITE.tagline,
    slogan: SITE.slogan,
    address: SITE.address,
    logoAlt: `${SITE.name} — logo`,
    hours: [
      { day: "Mardi :", time: "9h30 – 18h30" },
      { day: "Mercredi :", time: "9h30 – 18h30" },
      { day: "Jeudi :", time: "9h30 – 18h30" },
    ],
  },

  nav: {
    home: "Accueil",
    about: "À propos",
    services: "Mes prestations",
    contact: "Contact",
    cta: "Prendre rendez-vous",
    ariaMain: "Navigation principale",
    ariaMobile: "Navigation mobile",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },

  footer: {
    about: "Une approche globale de la santé au féminin.",
    quick: "Liens rapides",
    legal: "Mentions légales",
    coordinates: "Coordonnées",
    whatsapp: "Contacter via WhatsApp",
    rights: "Tous droits réservés",
    disclaimer: "Les pratiques de médecine chinoise ne se substituent pas à un avis ou un traitement médical.",
  },

  wa: {
    aria: "Contacter par WhatsApp",
    tooltip: "Écrivez-moi sur WhatsApp",
    message: "Bonjour, je souhaite prendre rendez-vous",
    reserve: (title: string) => `Bonjour, j'aurais aimé plus d'informations /reserver ${title}`,
  },

  cta: {
    eyebrow: "Rendez-vous",
    title: "Prête à prendre soin de vous ?",
    text: "Je vous accompagne avec écoute et douceur, à votre rythme.",
    book: "Prendre rendez-vous",
    form: "Formulaire de contact",
  },

  notFound: {
    eyebrow: "Erreur 404",
    title: "Page introuvable",
    text: "La page que vous cherchez n'existe pas ou a été déplacée.",
    back: "Retour à l'accueil",
  },
  error: {
    title: "Cette page n'a pas pu se charger",
    text: "Une erreur est survenue. Vous pouvez réessayer.",
    retry: "Réessayer",
  },

  meta: {
    home: {
      title: `${SITE.name} – Médecine chinoise, santé au féminin`,
      description: "Du symptôme à la cause : acupuncture, ventouses, Tuina, phytothérapie et nutrition pour accompagner la santé des femmes.",
    },
    about: {
      title: `À propos – ${SITE.name}`,
      description: "Mon parcours, ma philosophie et mes valeurs de praticienne en médecine chinoise dédiée à la santé des femmes.",
    },
    services: {
      title: `Mes prestations – ${SITE.name}`,
      description: "Acupuncture, ventouses, Tuina, phytothérapie, nutrition, drainage lymphatique, grossesse et post-partum : découvrez mes soins.",
    },
    contact: {
      title: `Contact & rendez-vous – ${SITE.name}`,
      description: "Prenez rendez-vous en cabinet ou à distance : formulaire, téléphone ou WhatsApp.",
    },
    legal: {
      title: `Mentions légales – ${SITE.name}`,
      description: "Mentions légales, hébergement et protection des données personnelles.",
    },
  },

  home: {
    heroAlt: "Salle de soin lumineuse et apaisante",
    h1a: "Du symptôme ",
    h1b: "à la cause",
    subtitle: "Une approche globale de la santé au féminin",
    intro: "J'accompagne les femmes grâce à la médecine chinoise et à une approche personnalisée associant acupuncture, ventouses, Tuina, phytothérapie, nutrition et coaching en hygiène de vie.",
    discover: "Découvrir mes prestations",
    approachEyebrow: "Mon approche",
    approachH2a: "Comprendre votre corps, ",
    approachH2b: "en profondeur",
    approachText: "Vous aider à mieux comprendre votre corps et à prendre soin de votre santé grâce à un accompagnement personnalisé, adapté à vos besoins.",
    portraitAlt: "[PHOTO PRATICIENNE] Portrait de la praticienne",
    more: "En savoir plus",
    specEyebrow: "Mes spécialités",
    specTitle: "Accompagner chaque étape de votre vie de femme",
    toolsEyebrow: "Mes outils thérapeutiques",
    toolsTitle: "Des pratiques complémentaires",
    methodEyebrow: "Ma méthode",
    methodTitle: "Un chemin en quatre étapes",
    formatsEyebrow: "Formats de consultation",
    formatsTitle: "Au cabinet ou à distance",
    formats: [
      { t: "En cabinet", d: "Acupuncture, ventouses, Tuina et drainage dans un espace calme et chaleureux." },
      { t: "À distance", d: "Selon la prestation : bilan, nutrition, phytothérapie et coaching en visio." },
    ],
  },

  about: {
    eyebrow: "Qui suis-je",
    title: "À propos de moi",
    portraitAlt: "[PHOTO PORTRAIT] La praticienne souriante",
    pathEyebrow: "Mon parcours",
    hello: "Bonjour, je suis",
    p1: "Praticienne en médecine traditionnelle chinoise depuis 4 ans, j'exerce à Jérusalem et dans les alentours où j'accompagne principalement les femmes, à chaque étape de leur vie.",
    p2: "Mon chemin vers la médecine chinoise est né d'une conviction : notre corps nous parle, et chaque symptôme est un message. J'ai voulu apprendre à l'écouter, puis à aider d'autres femmes à le faire.",
    p3: "Aujourd'hui, j'associe acupuncture, Tuina, ventouses, phytothérapie et conseils d'hygiène de vie pour vous proposer un accompagnement complet, doux et profondément humain.",
    philoEyebrow: "Ma philosophie",
    philoTitle: "« Du symptôme à la cause »",
    philoText: "Plutôt que de seulement soulager un symptôme, je cherche avec vous l'origine du déséquilibre. La médecine chinoise considère le corps comme un tout : émotions, alimentation, sommeil et cycles sont intimement liés.",
    approachEyebrow: "Mon approche",
    approachText: "Vous aider à mieux comprendre votre corps et à prendre soin de votre santé grâce à un accompagnement personnalisé, adapté à vos besoins.",
    valuesEyebrow: "Mes valeurs",
    valuesTitle: "Ce qui guide ma pratique",
    values: [
      { t: "Écoute", d: "Un espace où votre parole est accueillie sans jugement." },
      { t: "Bienveillance", d: "Des soins doux, respectueux de votre corps et de votre rythme." },
      { t: "Personnalisation", d: "Chaque protocole est pensé pour vous, et pour vous seule." },
      { t: "Pédagogie", d: "Comprendre ce qui se passe pour devenir actrice de votre santé." },
    ],
    trainingEyebrow: "Formations et diplômes",
    trainingTitle: "Mon parcours de formation",
    training: [
      { y: "2019 – 2023", t: "Diplôme en médecine traditionnelle chinoise" },
      { y: "", t: "Formation en Tuina et massages médicales et de relaxation" },
      { y: "", t: "Spécialisation gynécologie en MTC" },
      { y: "", t: "Formation en nutrition et phytothérapie chinoise" },
    ],
  },

  services: {
    eyebrow: "Soins & accompagnements",
    title: "Mes prestations",
    text: "Une approche globale et personnalisée : chaque soin s'inscrit dans un accompagnement pensé pour vous.",
    ideal: "Idéal pour :",
    book: "Réserver",
    domainsEyebrow: "Domaines d'accompagnement",
    domainsTitle: "Ce pour quoi je vous accompagne",
    modalitiesEyebrow: "Modalités",
    modalitiesTitle: "Comment nous travaillons ensemble",
    modalities: [
      { t: "Consultations en cabinet", d: "Pour tous les soins manuels et l'acupuncture." },
      { t: "Accompagnement à distance", d: "Selon la prestation : bilan, nutrition, phytothérapie, coaching." },
    ],
    faqEyebrow: "FAQ",
    faqTitle: "Questions fréquentes",
  },

  contact: {
    eyebrow: "Rendez-vous",
    title: "Contactez-moi",
    text: "Une question, une envie de prendre soin de vous ? Je vous réponds avec plaisir.",
    formTitle: "Envoyer un message",
    name: "Nom et prénom *",
    phone: "Téléphone",
    reason: "Motif *",
    choose: "Choisir…",
    message: "Message *",
    consent: "J'accepte que mes données soient utilisées pour être recontactée. Elles ne seront jamais transmises à des tiers.",
    submit: "Envoyer sur WhatsApp",
    submitting: "Ouverture de WhatsApp…",
    sent: "Merci ! WhatsApp s'est ouvert avec votre message : il suffit de l'envoyer. Je vous réponds rapidement.",
    errName: "Merci d'indiquer votre nom et prénom.",
    errReason: "Merci de choisir un motif.",
    errMessage: "Votre message doit contenir au moins 10 caractères.",
    errConsent: "Votre consentement est nécessaire.",
    waGreeting: "Bonjour, je souhaite prendre rendez-vous.",
    waName: "Nom",
    waPhone: "Téléphone",
    waReason: "Motif",
    coordinates: "Coordonnées",
    writeWa: "Écrire sur WhatsApp",
    note: "Consultations en cabinet et accompagnement à distance selon la prestation.",
    mapTitle: "Localisation du cabinet",
  },

  legal: {
    eyebrow: "Informations",
    title: "Mentions légales",
    sections: legalSections,
  },

  specialites: [
    { title: "Santé hormonale", text: "SOPK, endométriose, SPM, cycles irréguliers." },
    { title: "Santé métabolique", text: "Soutien de l'équilibre glycémique." },
    { title: "Santé digestive", text: "Troubles gastriques et inconfort digestif." },
    { title: "Douleurs chroniques et fatigue", text: "Fibromyalgie, tensions et stress." },
    { title: "Drainage lymphatique", text: "Favoriser la circulation et la légèreté." },
    { title: "Grossesse et post-partum", text: "Un accompagnement doux à chaque étape." },
  ],

  outils: ["Acupuncture", "Ventouses", "Tuina", "Phytothérapie", "Nutrition", "Coaching en hygiène de vie"],

  methode: [
    { title: "Écoute et bilan complet", text: "Un temps d'échange approfondi sur votre histoire, votre mode de vie et vos symptômes." },
    { title: "Compréhension de la cause", text: "Identifier l'origine du déséquilibre selon la lecture de la médecine chinoise." },
    { title: "Protocole personnalisé", text: "Des soins et conseils choisis pour vous, adaptés à votre rythme." },
    { title: "Suivi et ajustements", text: "Nous faisons évoluer l'accompagnement au fil de vos ressentis." },
  ],

  /** Même ordre que PRESTATION_IMAGES dans constants.ts. */
  prestations: [
    { title: "Acupuncture", desc: "Par la pose de fines aiguilles stériles sur des points précis, l'acupuncture vise à rétablir la libre circulation de l'énergie et à soutenir l'équilibre global du corps.", duration: "Durée : 1h", ideal: "troubles du cycle, stress, sommeil, douleurs." },
    { title: "Ventouses", desc: "Posées sur la peau, les ventouses créent une légère aspiration qui favorise la circulation et aide à relâcher les tensions musculaires profondes.", duration: "Durée : 20 min à 45 min", ideal: "tensions dorsales, fatigue, récupération." },
    { title: "Tuina (massage thérapeutique chinois)", desc: "Un massage énergétique profond qui travaille sur les méridiens pour soulager les tensions et accompagner le corps vers plus de détente.", duration: "Durée : 30 min à 1h", ideal: "douleurs chroniques, stress, raideurs." },
    { title: "Phytothérapie", desc: "Des formules de plantes issues de la pharmacopée chinoise, choisies selon votre terrain, pour prolonger les bienfaits des séances au quotidien.", duration: "Durée : 6/7", ideal: "équilibre hormonal, digestion, vitalité." },
    { title: "Nutrition", desc: "Des conseils alimentaires inspirés de la diététique chinoise, simples et adaptés à vos goûts, pour nourrir votre énergie en profondeur.", duration: "", ideal: "digestion, glycémie, fatigue." },
    { title: "Coaching nutritionnelle  en hygiène de vie.", desc: "Sommeil, rythme, mouvement, gestion du stress : nous construisons ensemble des habitudes durables et réalistes.\nRéaliation en présentiel et a distance.", duration: "", ideal: "stress, sommeil, envie de changement." },
    { title: "Drainage lymphatique", desc: "Des manœuvres douces et rythmées pour soutenir la circulation lymphatique et favoriser une sensation de légèreté.", duration: "Durée : 45 min à 1h30", ideal: "jambes lourdes, rétention d'eau." },
    { title: "Accompagnement grossesse et post-partum", desc: "Un suivi bienveillant pour soutenir votre bien-être pendant la grossesse puis accompagner la récupération après l'accouchement.", duration: "Durée : 6/7", ideal: "nausées, fatigue, récupération post-natale." },
    { title: "Auriculothérapie", desc: "Des aiguilles très fines sont posées sur des points précis de l'oreille, réflexes des organes du corps. Ce soin doux apaise le système nerveux et accompagne votre rééquilibrage. Je pratique aussi le protocole Nada, un protocole de cinq points utilisé pour le stress et les addictions.", duration: "Durée : 30 min à 1h", ideal: "stress, perte de poids, protocole Nada." },
  ],

  faq: [
    { q: "Comment se déroule une première séance ?", a: "La première séance dure environ 1h30. Elle commence par un bilan approfondi (antécédents, mode de vie, observation du pouls et de la langue), suivi d'un premier soin adapté." },
    { q: "L'acupuncture fait-elle mal ?", a: "Les aiguilles sont très fines. Vous pouvez ressentir un léger picotement ou une sensation de chaleur, généralement bien tolérés et rapidement oubliés." },
    { q: "Combien de séances faut-il ?", a: "Cela dépend de votre situation. Un premier bilan est souvent fait après 3 à 4 séances, puis le rythme est ajusté ensemble." },
    { q: "Est-ce compatible avec un suivi médical ?", a: "Oui. La médecine chinoise est complémentaire et ne remplace jamais un avis ou un traitement médical. Je vous encourage à poursuivre votre suivi." },
    { q: "Peut-on consulter enceinte ?", a: "Oui, avec des protocoles spécifiques et adaptés à chaque trimestre, dans le respect de votre suivi obstétrical." },
    { q: "Comment fonctionne la consultation à distance ?", a: "Par visioconférence, pour les bilans, la nutrition, la phytothérapie et le coaching. Les soins manuels se font au cabinet." },
  ],

  motifs: ["Première consultation", "Acupuncture", "Tuina", "Nutrition / phytothérapie", "Grossesse / post-partum", "Consultation à distance", "Autre"],
};

export type Dict = typeof fr;
