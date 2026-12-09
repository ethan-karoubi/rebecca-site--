/**
 * Site text in English.
 * Same structure as fr.ts: TypeScript flags any missing key.
 * Written as natural, professional English for a Chinese medicine practice (not a word-for-word translation).
 * Bracketed passages [ ] are placeholders to complete, as in the French version.
 */
import { SITE } from "@/lib/constants";
import type { Dict } from "./fr";

const NAME = SITE.name;
const ADDRESS = "8 San Martin Street, Katamon, Jerusalem";

const legalSections: [string, string[]][] = [
  ["Site publisher", [
    `${NAME} – Traditional Chinese Medicine practitioner.`,
    `Clinic address: ${ADDRESS}.`,
    `Email: ${SITE.email}.`,
    "Business registration number: [TO BE COMPLETED].",
    `Publication director: ${NAME}.`,
  ]],
  ["Hosting", ["[HOSTING PROVIDER NAME AND ADDRESS – TO BE COMPLETED]"]],
  ["Nature of the services", [
    "The services offered (acupuncture, cupping, Tuina, herbal medicine, nutrition, auricular therapy, lymphatic drainage, lifestyle coaching, and pregnancy and postpartum support) belong to Traditional Chinese Medicine and a complementary wellness approach. They do not constitute medical care.",
    "They do not replace a diagnosis, medical advice or medical treatment, and must never lead you to stop or change an ongoing treatment without your doctor's approval.",
  ]],
  ["Medical prescription", [
    "To be seen for a consultation, each patient must bring a prescription from their doctor. This allows safe, well-coordinated care alongside your medical follow-up.",
    "Without a prescription, the practitioner reserves the right to postpone the consultation.",
  ]],
  ["No guarantee of results", [
    "The information on this website is provided for general information only. Treatments aim to support, relieve and promote balance; no result or cure is guaranteed, and effects vary from person to person.",
  ]],
  ["Intellectual property", [
    "All content on this website (text, photographs, illustrations, logo and graphic design) is protected by copyright. Any reproduction, display or distribution, in whole or in part, without the publisher's written permission is prohibited.",
  ]],
  ["Personal data", [
    "The information you submit (name, email address, phone number, reason for your request and message) is used solely to respond to your request and arrange your appointment. It is neither sold nor shared with third parties.",
    "It is kept for as long as needed to handle your request and the follow-up, and then deleted. [RETENTION PERIOD – TO BE CONFIRMED]",
    `In accordance with the applicable privacy legislation, you have the right to access, correct and delete your data. To exercise these rights, write to ${SITE.email}.`,
  ]],
  ["Cookies and third-party services", [
    "This website does not set advertising cookies. Some embedded or linked services (Google Maps, WhatsApp, Facebook, Instagram) are operated by third parties, which may use their own cookies and are subject to their own terms of use.",
  ]],
  ["External links", [
    "The website may contain links to other websites. The publisher has no control over their content and accepts no responsibility for it.",
  ]],
  ["Governing law", ["[GOVERNING LAW AND COMPETENT JURISDICTION – TO BE CONFIRMED]"]],
];

export const en: Dict = {
  language: { aria: "Choose language" },
  skip: "Skip to content",

  site: {
    name: NAME,
    tagline: "Chinese medicine · Women's health",
    slogan: "From symptom to root cause",
    address: ADDRESS,
    logoAlt: `${NAME} — logo`,
    hours: [
      { day: "Tuesday:", time: "9:30 am – 6:30 pm" },
      { day: "Wednesday:", time: "9:30 am – 6:30 pm" },
      { day: "Thursday:", time: "9:30 am – 6:30 pm" },
    ],
  },

  nav: {
    home: "Home",
    about: "About",
    services: "My services",
    contact: "Contact",
    cta: "Book an appointment",
    ariaMain: "Main navigation",
    ariaMobile: "Mobile navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },

  footer: {
    about: "A holistic approach to women's health.",
    quick: "Quick links",
    legal: "Legal notice",
    coordinates: "Contact details",
    whatsapp: "Contact via WhatsApp",
    rights: "All rights reserved",
    disclaimer: "Chinese medicine practices do not replace medical advice or treatment.",
  },

  wa: {
    aria: "Contact via WhatsApp",
    tooltip: "Message me on WhatsApp",
    message: "Hello, I'd like to book an appointment",
    // The "/reserver" keyword and the service name (in French) are kept as-is.
    reserve: (title: string) => `Hello, I'd like more information /reserver ${title}`,
  },

  cta: {
    eyebrow: "Appointments",
    title: "Ready to take care of yourself?",
    text: "I'll support you with attention and gentleness, at your own pace.",
    book: "Book an appointment",
    form: "Contact form",
  },

  notFound: {
    eyebrow: "Error 404",
    title: "Page not found",
    text: "The page you are looking for doesn't exist or has been moved.",
    back: "Back to home",
  },
  error: {
    title: "This page couldn't load",
    text: "Something went wrong. You can try again.",
    retry: "Try again",
  },

  meta: {
    home: {
      title: `${NAME} – Chinese medicine, women's health`,
      description: "From symptom to root cause: acupuncture, cupping, Tuina, herbal medicine and nutrition to support women's health.",
    },
    about: {
      title: `About – ${NAME}`,
      description: "My journey, philosophy and values as a Chinese medicine practitioner dedicated to women's health.",
    },
    services: {
      title: `My services – ${NAME}`,
      description: "Acupuncture, cupping, Tuina, herbal medicine, nutrition, lymphatic drainage, pregnancy and postpartum care: discover my treatments.",
    },
    contact: {
      title: `Contact & appointments – ${NAME}`,
      description: "Book an appointment in the clinic or remotely: contact form, phone or WhatsApp.",
    },
    legal: {
      title: `Legal notice – ${NAME}`,
      description: "Legal notice, hosting and personal data protection.",
    },
  },

  home: {
    heroAlt: "Bright, calming treatment room",
    h1a: "From symptom ",
    h1b: "to root cause",
    subtitle: "A holistic approach to women's health",
    intro: "I support women through Chinese medicine and a personalized approach that combines acupuncture, cupping, Tuina, herbal medicine, nutrition and lifestyle coaching.",
    discover: "Discover my services",
    approachEyebrow: "My approach",
    approachH2a: "Understand your body, ",
    approachH2b: "in depth",
    approachText: "Helping you better understand your body and take care of your health through personalized support, tailored to your needs.",
    portraitAlt: `Portrait of ${NAME}, Chinese medicine practitioner`,
    more: "Learn more about me",
    specEyebrow: "My specialties",
    specTitle: "Supporting every stage of a woman's life",
    toolsEyebrow: "My therapeutic tools",
    toolsTitle: "Complementary practices",
    methodEyebrow: "My method",
    methodTitle: "A four-step journey",
    formatsEyebrow: "Consultation formats",
    formatsTitle: "In the clinic or remotely",
    formats: [
      { t: "In the clinic", d: "Acupuncture, cupping, Tuina and lymphatic drainage in a calm, welcoming space." },
      { t: "Remotely", d: "Depending on the service: assessment, nutrition, herbal medicine and coaching by video call." },
    ],
  },

  about: {
    eyebrow: "Who I am",
    title: "About me",
    portraitAlt: `Portrait of ${NAME}, Chinese medicine practitioner`,
    pathEyebrow: "My journey",
    hello: "Hello, I'm",
    p1: "I have been practicing Traditional Chinese Medicine for 4 years. I work in Jerusalem and the surrounding area, where I mainly support women at every stage of their lives.",
    p2: "My path to Chinese medicine began with a conviction: our body speaks to us, and every symptom is a message. I wanted to learn to listen to it, and then to help other women do the same.",
    p3: "Today, I combine acupuncture, Tuina, cupping, herbal medicine and lifestyle advice to offer you complete support that is gentle and deeply human.",
    philoEyebrow: "My philosophy",
    philoTitle: "“From symptom to root cause”",
    philoText: "Rather than simply relieving a symptom, I look with you for the source of the imbalance. Chinese medicine sees the body as a whole: emotions, diet, sleep and cycles are closely connected.",
    approachEyebrow: "My approach",
    approachText: "Helping you better understand your body and take care of your health through personalized support, tailored to your needs.",
    valuesEyebrow: "My values",
    valuesTitle: "What guides my practice",
    values: [
      { t: "Listening", d: "A space where you are heard without judgment." },
      { t: "Kindness", d: "Gentle treatments that respect your body and your pace." },
      { t: "Personalization", d: "Every plan is designed for you, and for you alone." },
      { t: "Education", d: "Understanding what is happening so you can take an active role in your health." },
    ],
    trainingEyebrow: "Training and qualifications",
    trainingTitle: "My training path",
    training: [
      { y: "2019 – 2023", t: "Diploma in Traditional Chinese Medicine" },
      { y: "", t: "Training in Tuina, medical massage and relaxation massage" },
      { y: "", t: "Specialization in gynecology within TCM" },
      { y: "", t: "Training in Chinese nutrition and herbal medicine" },
    ],
  },

  services: {
    eyebrow: "Treatments & support",
    title: "My services",
    text: "A holistic, personalized approach: each treatment is part of a care plan designed for you.",
    ideal: "Ideal for:",
    book: "Book",
    domainsEyebrow: "Areas of support",
    domainsTitle: "What I support you with",
    modalitiesEyebrow: "How it works",
    modalitiesTitle: "How we work together",
    modalities: [
      { t: "In-clinic consultations", d: "For all hands-on treatments and acupuncture." },
      { t: "Remote support", d: "Depending on the service: assessment, nutrition, herbal medicine and coaching." },
    ],
    faqEyebrow: "FAQ",
    faqTitle: "Frequently asked questions",
  },

  contact: {
    eyebrow: "Appointments",
    title: "Get in touch",
    text: "Have a question, or ready to start taking care of yourself? I'd be happy to hear from you.",
    formTitle: "Send a message",
    name: "Full name *",
    phone: "Phone",
    reason: "Reason for your visit *",
    choose: "Choose…",
    message: "Message *",
    consent: "I agree to my details being used so that I can be contacted. They will never be shared with third parties.",
    submit: "Send via WhatsApp",
    submitting: "Opening WhatsApp…",
    sent: "Thank you! WhatsApp has opened with your message: just press send. I'll get back to you shortly.",
    errName: "Please enter your full name.",
    errReason: "Please choose a reason.",
    errMessage: "Your message must be at least 10 characters long.",
    errConsent: "Your consent is required.",
    waGreeting: "Hello, I'd like to book an appointment.",
    waName: "Name",
    waPhone: "Phone",
    waReason: "Reason",
    coordinates: "Contact details",
    writeWa: "Message me on WhatsApp",
    note: "In-clinic consultations and remote support, depending on the service.",
    mapTitle: "Clinic location",
  },

  legal: {
    eyebrow: "Information",
    title: "Legal notice",
    sections: legalSections,
  },

  specialites: [
    { title: "Hormonal health", text: "PCOS, endometriosis, PMS, irregular cycles." },
    { title: "Metabolic health", text: "Support for healthy blood sugar balance." },
    { title: "Digestive health", text: "Stomach issues and digestive discomfort." },
    { title: "Chronic pain and fatigue", text: "Fibromyalgia, tension and stress." },
    { title: "Lymphatic drainage", text: "Encouraging circulation and a feeling of lightness." },
    { title: "Pregnancy and postpartum", text: "Gentle support at every stage." },
  ],

  outils: ["Acupuncture", "Cupping", "Tuina", "Herbal medicine", "Nutrition", "Lifestyle coaching"],

  methode: [
    { title: "Listening and full assessment", text: "An in-depth conversation about your history, your lifestyle and your symptoms." },
    { title: "Understanding the root cause", text: "Identifying the source of the imbalance through the lens of Chinese medicine." },
    { title: "A personalized plan", text: "Treatments and advice chosen for you, adapted to your pace." },
    { title: "Follow-up and adjustments", text: "We adapt the support as you progress and as you feel." },
  ],

  prestations: [
    { title: "Acupuncture", desc: "By placing fine, sterile needles on specific points, acupuncture aims to restore the free flow of energy (qi) and support the body's overall balance.", duration: "Duration: 1 hour", ideal: "cycle irregularities, stress, sleep, pain." },
    { title: "Cupping", desc: "Placed on the skin, the cups create gentle suction that stimulates circulation and helps release deep muscle tension.", duration: "Duration: 20 to 45 minutes", ideal: "back tension, fatigue, recovery." },
    { title: "Tuina (Chinese therapeutic massage)", desc: "A deep, energy-based massage that works along the meridians to relieve tension and guide the body toward deeper relaxation.", duration: "Duration: 30 minutes to 1 hour", ideal: "chronic pain, stress, stiffness." },
    { title: "Herbal medicine", desc: "Formulas made from traditional Chinese herbs, chosen to suit your individual constitution, to carry the benefits of your sessions into daily life.", duration: "Duration: 6/7", ideal: "hormonal balance, digestion, vitality." },
    { title: "Nutrition", desc: "Dietary advice inspired by Chinese dietetics, simple and tailored to your tastes, to nourish your energy from within.", duration: "", ideal: "digestion, blood sugar, fatigue." },
    { title: "Nutrition and lifestyle coaching", desc: "Sleep, daily rhythm, movement, stress management: together we build lasting, realistic habits.\nAvailable in person and remotely.", duration: "", ideal: "stress, sleep, a desire for change." },
    { title: "Lymphatic drainage", desc: "Gentle, rhythmic movements that support lymphatic circulation and promote a feeling of lightness.", duration: "Duration: 45 minutes to 1.5 hours", ideal: "heavy legs, water retention." },
    { title: "Pregnancy and postpartum support", desc: "Caring support for your well-being throughout pregnancy, followed by help with your recovery after childbirth.", duration: "Duration: 6/7", ideal: "nausea, fatigue, postnatal recovery." },
    { title: "Auricular therapy (ear acupuncture)", desc: "Very fine needles are placed on precise points of the ear, which reflect the body's organs. This gentle treatment calms the nervous system and supports your return to balance. I also offer the NADA protocol, a five-point ear protocol used to support people with stress and addiction.", duration: "Duration: 30 minutes to 1 hour", ideal: "stress, weight loss, NADA protocol." },
  ],

  faq: [
    { q: "What happens during a first session?", a: "The first session lasts about 1.5 hours. It begins with an in-depth assessment (medical history, lifestyle, pulse and tongue diagnosis), followed by a first treatment tailored to you." },
    { q: "Does acupuncture hurt?", a: "The needles are very fine. You may feel a slight tingling or a sensation of warmth, which is generally well tolerated and quickly forgotten." },
    { q: "How many sessions will I need?", a: "It depends on your situation. A first review is often done after 3 to 4 sessions, and we then adjust the pace together." },
    { q: "Is it compatible with medical care?", a: "Yes. Chinese medicine is complementary and never replaces medical advice or treatment. I encourage you to continue your medical follow-up." },
    { q: "Can I have a session while pregnant?", a: "Yes, using specific protocols adapted to each trimester, in coordination with your prenatal care." },
    { q: "How do remote consultations work?", a: "By video call, for assessments, nutrition, herbal medicine and coaching. Hands-on treatments take place at the clinic." },
  ],

  motifs: ["First consultation", "Acupuncture", "Tuina", "Nutrition / herbal medicine", "Pregnancy / postpartum", "Remote consultation", "Other"],
};
