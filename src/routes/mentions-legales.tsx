import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/ui";
import { fr, usePageMeta, useT } from "@/lib/i18n";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title: fr.meta.legal.title },
      { name: "description", content: fr.meta.legal.description },
      { property: "og:title", content: "Mentions légales" },
      { property: "og:description", content: "Informations légales du site." },
    ],
  }),
  component: Legal,
});

function Legal() {
  const t = useT();
  usePageMeta(t.meta.legal);
  return (
    <>
      <PageHero eyebrow={t.legal.eyebrow} title={t.legal.title} />
      <section className="container-site max-w-3xl space-y-8 py-20 leading-relaxed">
        {t.legal.sections.map(([title, paragraphs]) => (
          <div key={title}>
            <h2 className="text-3xl">{title}</h2>
            {paragraphs.map((d) => <p key={d} className="mt-3">{d}</p>)}
          </div>
        ))}
      </section>
    </>
  );
}
