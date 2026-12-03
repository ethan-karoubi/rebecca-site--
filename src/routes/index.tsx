import { createFileRoute, Link } from "@tanstack/react-router";
import * as Icons from "lucide-react";
import { Building2, Laptop, Sparkles } from "lucide-react";
import { CtaFinal } from "@/components/site/Layout";
import { btn, LeafMotif, Reveal, SectionTitle } from "@/components/site/ui";
import { IMAGES, SPECIALITE_ICONS, whatsappLink } from "@/lib/constants";
import { fr, usePageMeta, useT } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: fr.meta.home.title },
      { name: "description", content: fr.meta.home.description },
      { property: "og:title", content: "Du symptôme à la cause – Médecine chinoise au féminin" },
      { property: "og:description", content: "Une approche globale et personnalisée de la santé au féminin." },
    ],
  }),
  component: Index,
});

function Index() {
  const t = useT();
  usePageMeta(t.meta.home);
  const formatIcons = [Building2, Laptop];

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[85vh] items-center overflow-hidden">
        <img src={IMAGES.hero} alt={t.home.heroAlt} width={1600} height={1008} className="absolute inset-0 h-full w-full object-cover object-right rtl:-scale-x-100" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/10 rtl:bg-gradient-to-l" />
        <div className="container-site relative py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">{t.site.tagline}</p>
            <h1 className="display-xl mt-5">{t.home.h1a}<em className="text-primary-hover">{t.home.h1b}</em></h1>
            <p className="mt-5 font-serif text-2xl text-ink md:text-3xl">{t.home.subtitle}</p>
            <p className="mt-6 max-w-xl leading-relaxed">{t.home.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappLink(t.wa.message)} target="_blank" rel="noopener noreferrer" className={btn({ variant: "primary" })}>{t.nav.cta}</a>
              <Link to="/prestations" className={btn({ variant: "secondary" })}>{t.home.discover}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRÉSENTATION */}
      <section className="py-20 md:py-28">
        <div className="container-site grid items-center gap-12 md:grid-cols-2">
          <Reveal className="relative">
            <div className="absolute -start-4 -top-4 h-full w-full rounded-2xl border border-primary" />
            <img src={IMAGES.portrait} alt={t.home.portraitAlt} width={896} height={1152} loading="lazy" className="relative aspect-[4/5] w-full rounded-2xl object-cover" />
          </Reveal>
          <Reveal delay={150}>
            <p className="eyebrow">{t.home.approachEyebrow}</p>
            <h2 className="display-lg mt-3">{t.home.approachH2a}<em className="text-primary-hover">{t.home.approachH2b}</em></h2>
            <div className="mt-5 h-px w-16 bg-primary" />
            <p className="mt-6 text-lg leading-relaxed">{t.home.approachText}</p>
            <Link to="/a-propos" className={btn({ variant: "secondary" }) + " mt-8"}>{t.home.more}</Link>
          </Reveal>
        </div>
      </section>

      {/* SPÉCIALITÉS */}
      <section className="bg-muted py-20 md:py-28">
        <div className="container-site">
          <SectionTitle eyebrow={t.home.specEyebrow} title={t.home.specTitle} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.specialites.map((s, i) => {
              const Icon = Icons[SPECIALITE_ICONS[i]!] as Icons.LucideIcon;
              return (
                <Reveal key={SPECIALITE_ICONS[i]} delay={i * 80}>
                  <article className="h-full rounded-2xl border border-transparent bg-card p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lift">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary-hover"><Icon className="h-5 w-5" /></span>
                    <h3 className="mt-6 text-2xl">{s.title}</h3>
                    <p className="mt-3 text-muted-foreground">{s.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUTILS */}
      <section className="py-20 md:py-28">
        <div className="container-site">
          <SectionTitle eyebrow={t.home.toolsEyebrow} title={t.home.toolsTitle} />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {t.outils.map((o) => (
              <div key={o} className="flex flex-col items-center gap-3 rounded-2xl bg-secondary px-4 py-8 text-center">
                <Sparkles className="h-5 w-5 text-primary-hover" />
                <span className="font-serif text-lg text-ink">{o}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MÉTHODE */}
      <section className="relative overflow-hidden bg-muted py-20 md:py-28">
        <LeafMotif className="absolute -end-16 top-10 h-80 w-80 text-primary opacity-20" />
        <div className="container-site relative">
          <SectionTitle eyebrow={t.home.methodEyebrow} title={t.home.methodTitle} />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.methode.map((m, i) => (
              <Reveal key={m.title} delay={i * 100}>
                <li className="border-t border-primary pt-6">
                  <span className="font-serif text-5xl text-primary">0{i + 1}</span>
                  <h3 className="mt-3 text-2xl">{m.title}</h3>
                  <p className="mt-3 text-muted-foreground">{m.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FORMATS */}
      <section className="py-20 md:py-28">
        <div className="container-site">
          <SectionTitle eyebrow={t.home.formatsEyebrow} title={t.home.formatsTitle} />
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            {t.home.formats.map(({ t: title, d }, i) => {
              const Icon = formatIcons[i]!;
              return (
                <div key={title} className="rounded-2xl border p-10 transition-all duration-300 hover:border-primary hover:shadow-lift">
                  <Icon className="h-7 w-7 text-primary-hover" />
                  <h3 className="mt-5 text-3xl">{title}</h3>
                  <p className="mt-3 text-muted-foreground">{d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaFinal />
    </>
  );
}
