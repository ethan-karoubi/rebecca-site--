import { createFileRoute } from "@tanstack/react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { Clock, MapPin, Phone } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { btn, PageHero, WhatsAppIcon } from "@/components/site/ui";
import { SITE, whatsappLink } from "@/lib/constants";
import { fr, usePageMeta, useT, type Dict } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: fr.meta.contact.title },
      { name: "description", content: fr.meta.contact.description },
      { property: "og:title", content: "Contact – Médecine chinoise au féminin" },
      { property: "og:description", content: "Écrivez-moi pour prendre rendez-vous." },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({ "@context": "https://schema.org", "@type": "HealthAndBeautyBusiness", name: SITE.name, telephone: SITE.phone, address: SITE.address, slogan: SITE.slogan }),
    }],
  }),
  component: Contact,
});

/** Le schéma est recréé quand la langue change, pour que les messages d'erreur suivent. */
const makeSchema = (c: Dict["contact"]) => z.object({
  name: z.string().trim().min(2, c.errName).max(100),
  phone: z.string().trim().max(30).optional(),
  motif: z.string().min(1, c.errReason),
  message: z.string().trim().min(10, c.errMessage).max(2000),
  consent: z.literal(true, { errorMap: () => ({ message: c.errConsent }) }),
  website: z.string().max(0).optional(), // honeypot
});
type Form = z.infer<ReturnType<typeof makeSchema>>;

const field = "mt-2 w-full rounded-xl border bg-background px-4 py-3 text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30";

function Contact() {
  const t = useT();
  usePageMeta(t.meta.contact);
  const c = t.contact;
  const schema = useMemo(() => makeSchema(c), [c]);
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<Form>({ resolver: zodResolver(schema) });

  const onSubmit = async (d: Form) => {
    const text = `${c.waGreeting}\n\n${c.waName} : ${d.name}${d.phone ? `\n${c.waPhone} : ${d.phone}` : ""}\n${c.waReason} : ${d.motif}\n\n${d.message}`;
    const url = whatsappLink(text);
    if (!window.open(url, "_blank", "noopener,noreferrer")) window.location.href = url;
    setSent(true);
    reset();
  };

  const Err = ({ m }: { m?: string | undefined }) => (m ? <p role="alert" className="mt-1 text-sm text-destructive">{m}</p> : null);

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} text={c.text} />
      <section className="py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-5">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5 rounded-2xl bg-muted p-6 md:p-10 lg:col-span-3">
            <h2 className="text-3xl">{c.formTitle}</h2>
            <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden {...register("website")} />
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-ink">{c.name}<input className={field} {...register("name")} /><Err m={errors.name?.message} /></label>
              <label className="block text-sm font-semibold text-ink">{c.phone}<input type="tel" dir="auto" className={field} {...register("phone")} /></label>
              <label className="block text-sm font-semibold text-ink">{c.reason}
                <select className={field} defaultValue="" {...register("motif")}>
                  <option value="" disabled>{c.choose}</option>
                  {t.motifs.map((m) => <option key={m}>{m}</option>)}
                </select><Err m={errors.motif?.message} />
              </label>
            </div>
            <label className="block text-sm font-semibold text-ink">{c.message}<textarea rows={5} dir="auto" className={field} {...register("message")} /><Err m={errors.message?.message} /></label>
            <label className="flex gap-3 text-sm">
              <input type="checkbox" className="mt-1 h-4 w-4 accent-primary" {...register("consent")} />
              <span>{c.consent}</span>
            </label>
            <Err m={errors.consent?.message} />
            <button type="submit" disabled={isSubmitting} className={btn({ variant: "primary" })}>{isSubmitting ? c.submitting : c.submit}</button>
            {sent && <p role="status" className="rounded-xl bg-secondary p-4 text-sm text-ink">{c.sent}</p>}
          </form>

          <aside className="space-y-6 lg:col-span-2">
            <h2 className="text-3xl">{c.coordinates}</h2>
            <ul className="space-y-4">
              <li className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-primary-hover" />{t.site.address}</li>
              <li><a href={SITE.phoneHref} className="flex gap-3 hover:text-primary-hover"><Phone className="h-5 w-5 text-primary-hover" /><span dir="ltr">{SITE.phone}</span></a></li>
              <li className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-primary-hover" /><span>{t.site.hours.map((h) => <span key={h.day} className="block">{h.day} <bdi dir="ltr">{h.time}</bdi></span>)}</span></li>
            </ul>
            <a href={whatsappLink(t.wa.message)} target="_blank" rel="noopener noreferrer" className={btn({ variant: "whatsapp" }) + " w-full py-4 text-base"}><WhatsAppIcon className="h-5 w-5" /> {c.writeWa}</a>
            <p className="text-sm text-muted-foreground">{c.note}</p>
          </aside>
        </div>
        <div className="container-site mt-16">
          <iframe title={c.mapTitle} src={SITE.mapEmbed} loading="lazy" className="h-72 w-full rounded-2xl border-0 md:aspect-video md:h-auto" />
        </div>
      </section>
    </>
  );
}
