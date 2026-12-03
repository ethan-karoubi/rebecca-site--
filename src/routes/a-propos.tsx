import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Ear, HeartHandshake, UserRound } from "lucide-react";
import { CtaFinal } from "@/components/site/Layout";
import { PageHero, Reveal, SectionTitle } from "@/components/site/ui";
import { IMAGES } from "@/lib/constants";
import { fr, usePageMeta, useT } from "@/lib/i18n";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: fr.meta.about.title },
      { name: "description", content: fr.meta.about.description },
      { property: "og:title", content: "À propos – Praticienne en médecine chinoise" },
      { property: "og:description", content: "Parcours, philosophie et valeurs : du symptôme à la cause." },
    ],
  }),
  component: About,
});

/** Même ordre que `about.values` dans les dictionnaires. */
const VALEUR_ICONS = [Ear, HeartHandshake, UserRound, BookOpen];

function About() {
  const t = useT();
  usePageMeta(t.meta.about);
  const a = t.about;

  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} />
      <section className="py-20 md:py-28">
        <div className="container-site grid items-center gap-12 md:grid-cols-2">
          <Reveal><img src={IMAGES.portrait} alt={a.portraitAlt} width={896} height={1152} loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover" /></Reveal>
          <Reveal delay={150} className="space-y-5 leading-relaxed">
            <p className="eyebrow">{a.pathEyebrow}</p>
            <h2 className="display-lg">{a.hello} {t.site.name}</h2>
            <p>{a.p1}</p>
            <p>{a.p2}</p>
            <p>{a.p3}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-muted py-20 md:py-28">
        <div className="container-site grid gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">{a.philoEyebrow}</p>
            <h2 className="display-lg mt-3">{a.philoTitle}</h2>
            <div className="mt-5 h-px w-16 bg-primary" />
            <p className="mt-6 leading-relaxed">{a.philoText}</p>
          </div>
          <div>
            <p className="eyebrow">{a.approachEyebrow}</p>
            <p className="mt-6 font-serif text-3xl leading-snug text-ink">{a.approachText}</p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-site">
          <SectionTitle eyebrow={a.valuesEyebrow} title={a.valuesTitle} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.map(({ t: title, d }, i) => {
              const Icon = VALEUR_ICONS[i]!;
              return (
                <div key={title} className="rounded-2xl bg-secondary p-8 text-center">
                  <Icon className="mx-auto h-7 w-7 text-primary-hover" />
                  <h3 className="mt-4 text-2xl">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-muted py-20 md:py-28">
        <div className="container-site max-w-3xl">
          <SectionTitle eyebrow={a.trainingEyebrow} title={a.trainingTitle} />
          <ol className="relative ms-3 border-s border-primary">
            {a.training.map((f) => (
              <li key={f.t} className="mb-10 ms-8">
                <span className="absolute -start-[7px] mt-1.5 h-3.5 w-3.5 rounded-full bg-primary" />
                <p className="eyebrow">{f.y}</p>
                <p className="mt-1 font-serif text-xl text-ink">{f.t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaFinal />
    </>
  );
}
