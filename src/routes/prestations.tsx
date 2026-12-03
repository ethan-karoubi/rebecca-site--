import { createFileRoute } from "@tanstack/react-router";
import { Building2, Clock, Laptop } from "lucide-react";
import { CtaFinal } from "@/components/site/Layout";
import { btn, PageHero, Reveal, SectionTitle } from "@/components/site/ui";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { IMAGES, PRESTATION_IMAGES, SPECIALITE_ICONS, whatsappLink } from "@/lib/constants";
import { fr, usePageMeta, useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/prestations")({
  head: () => ({
    meta: [
      { title: fr.meta.services.title },
      { name: "description", content: fr.meta.services.description },
      { property: "og:title", content: "Prestations – Médecine chinoise au féminin" },
      { property: "og:description", content: "Des soins doux et personnalisés pour la santé des femmes." },
    ],
  }),
  component: Prestations,
});

function Prestations() {
  const t = useT();
  usePageMeta(t.meta.services);
  const s = t.services;
  const modalityIcons = [Building2, Laptop];

  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} text={s.text} />

      <section className="py-20 md:py-28">
        <div className="container-site space-y-20 md:space-y-28">
          {t.prestations.map((p, i) => {
            const image = PRESTATION_IMAGES[i]!;
            // Le message WhatsApp de réservation garde toujours le nom français du soin.
            const frTitle = fr.prestations[i]!.title;
            return (
              <Reveal key={frTitle}>
                <article className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
                  <img src={image} alt={p.title} width={1024} height={768} loading="lazy" className={cn("aspect-[4/3] w-full rounded-2xl object-cover", image === IMAGES.portrait && "object-top", i % 2 && "md:order-2")} />
                  <div>
                    <p className="eyebrow">0{i + 1}</p>
                    <h2 className="mt-3 text-4xl">{p.title}</h2>
                    <div className="mt-4 h-px w-12 bg-primary" />
                    <p className="mt-5 leading-relaxed">{p.desc}</p>
                    <p className="mt-4"><strong className="text-ink">{s.ideal}</strong> {p.ideal}</p>
                    <div className="mt-5 flex flex-wrap gap-6 text-sm text-muted-foreground">
                      {p.duration ? <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary-hover" />{p.duration}</span> : null}
                    </div>
                    <a href={whatsappLink(t.wa.reserve(frTitle))} target="_blank" rel="noopener noreferrer" className={btn({ variant: "primary" }) + " mt-7"}>{s.book}</a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-muted py-20 md:py-28">
        <div className="container-site">
          <SectionTitle eyebrow={s.domainsEyebrow} title={s.domainsTitle} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.specialites.map((sp, i) => (
              <div key={SPECIALITE_ICONS[i]} className="rounded-2xl border-s-2 border-primary bg-card p-6 shadow-soft">
                <h3 className="text-2xl">{sp.title}</h3>
                <p className="mt-2 text-muted-foreground">{sp.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-site">
          <SectionTitle eyebrow={s.modalitiesEyebrow} title={s.modalitiesTitle} />
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            {s.modalities.map(({ t: title, d }, i) => {
              const Icon = modalityIcons[i]!;
              return (
                <div key={title} className="rounded-2xl bg-secondary p-8"><Icon className="h-6 w-6 text-primary-hover" /><h3 className="mt-4 text-2xl">{title}</h3><p className="mt-2 text-muted-foreground">{d}</p></div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-muted py-20 md:py-28">
        <div className="container-site max-w-3xl">
          <SectionTitle eyebrow={s.faqEyebrow} title={s.faqTitle} />
          <Accordion type="single" collapsible className="rounded-2xl bg-card px-6 shadow-soft">
            {t.faq.map((f, i) => (
              <AccordionItem key={i} value={`q${i}`}>
                <AccordionTrigger className="gap-4 py-5 text-start font-serif text-xl text-ink hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      <CtaFinal />
    </>
  );
}
