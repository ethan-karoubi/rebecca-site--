import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/ui";
import { SITE } from "@/lib/constants";

const SECTIONS: [string, string[]][] = [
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
    `Les informations que vous transmettez (nom, adresse email, téléphone, motif de la demande, message) sont utilisées uniquement pour répondre à votre demande et organiser votre rendez-vous. Elles ne sont ni vendues ni cédées à des tiers.`,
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

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title: `Mentions légales – ${SITE.name}` },
      { name: "description", content: "Mentions légales, hébergement et protection des données personnelles." },
      { property: "og:title", content: "Mentions légales" },
      { property: "og:description", content: "Informations légales du site." },
    ],
  }),
  component: () => (
    <>
      <PageHero eyebrow="Informations" title="Mentions légales" />
      <section className="container-site max-w-3xl space-y-8 py-20 leading-relaxed">
        {SECTIONS.map(([t, paragraphs]) => (
          <div key={t}>
            <h2 className="text-3xl">{t}</h2>
            {paragraphs.map((d) => <p key={d} className="mt-3">{d}</p>)}
          </div>
        ))}
      </section>
    </>
  ),
});
