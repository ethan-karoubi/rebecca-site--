import { Link } from "@tanstack/react-router";
import { Check, ChevronDown, Facebook, Instagram, MapPin, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { NAV, SITE, whatsappLink } from "@/lib/constants";
import { LANGUAGES, useLang, useT, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import logoImg from "@/assets/logo.png";
import { btn, FlagFR, FlagGB, FlagIL, LeafMotif, WhatsAppIcon } from "./ui";

function Logo() {
  const t = useT();
  return (
    <Link to="/" className="flex items-center gap-3 leading-none">
      <img src={logoImg} alt={t.site.logoAlt} width={300} height={299} className="h-14 w-14 shrink-0 object-contain md:h-16 md:w-16" />
      <span className="flex flex-col">
        <span className="font-serif text-xl text-ink md:text-2xl">{t.site.name}</span>
        <span className="mt-1 text-[0.65rem] uppercase tracking-[0.2em] text-primary-hover">{t.site.tagline}</span>
      </span>
    </Link>
  );
}

/** Drapeau et taille de chaque langue. Pour ajouter une langue, ajouter son drapeau ici. */
const FLAGS: Record<Lang, { Flag: ComponentType<{ className?: string }>; size: string }> = {
  fr: { Flag: FlagFR, size: "h-4 w-6" },
  en: { Flag: FlagGB, size: "h-4 w-6" },
  he: { Flag: FlagIL, size: "h-[17px] w-6" },
};
const flagRing = "rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,0.15)]";

/** Bouton de langue : montre le drapeau actuel et ouvre la liste des langues disponibles. */
function LangMenu({ onOpen }: { onOpen?: () => void }) {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btnRef.current?.focus(); }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const { Flag, size } = FLAGS[lang];

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={btnRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="lang-menu"
        aria-label={t.language.aria}
        onClick={() => { if (!open) onOpen?.(); setOpen(!open); }}
        className="flex h-11 cursor-pointer items-center gap-1.5 rounded-full border bg-background px-3 transition-all duration-300 hover:border-primary hover:shadow-soft"
      >
        <Flag className={cn(size, flagRing)} />
        <ChevronDown className={cn("h-3.5 w-3.5 text-muted-foreground transition-transform duration-200", open && "rotate-180")} />
      </button>
      {open && (
        <div id="lang-menu" role="menu" aria-label={t.language.aria} className="absolute end-0 top-full z-[70] mt-2 min-w-44 animate-in fade-in-0 zoom-in-95 rounded-2xl border bg-background p-1.5 shadow-lift">
          {LANGUAGES.map(({ code, label }) => {
            const { Flag: ItemFlag, size: itemSize } = FLAGS[code];
            const active = code === lang;
            return (
              <button
                key={code}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                lang={code}
                onClick={() => { setLang(code); setOpen(false); btnRef.current?.focus(); }}
                className={cn("flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-start text-sm transition-colors hover:bg-secondary", active ? "font-semibold text-ink" : "text-foreground")}
              >
                <ItemFlag className={cn(itemSize, flagRing, "shrink-0")} />
                <span className="flex-1 text-start"><bdi>{label}</bdi></span>
                {active && <Check className="h-4 w-4 shrink-0 text-primary-hover" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

const navLink = "relative py-2 text-sm font-medium text-ink transition-colors hover:text-primary-hover after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left rtl:after:origin-right after:scale-x-0 after:bg-primary after:transition-transform data-[status=active]:after:scale-x-100";

export function Header() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <header className={cn("sticky top-0 z-50 transition-all duration-300", scrolled && !open ? "bg-background/85 shadow-soft backdrop-blur-md" : "bg-background")}>
      <div className="container-site flex h-20 items-center justify-between gap-4">
        <Logo />
        <nav aria-label={t.nav.ariaMain} className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className={navLink} activeOptions={{ exact: true }}>{t.nav[n.key]}</Link>
          ))}
          <a href={whatsappLink(t.wa.message)} target="_blank" rel="noopener noreferrer" className={btn({ variant: "primary" })}>{t.nav.cta}</a>
          <LangMenu />
        </nav>
        <div className="flex items-center gap-1 lg:hidden">
          <LangMenu onOpen={() => setOpen(false)} />
          <button className="flex h-11 w-11 items-center justify-center text-ink" aria-label={open ? t.nav.closeMenu : t.nav.openMenu} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
      <div id="mobile-menu" className={cn("fixed inset-0 top-20 z-[60] lg:hidden transition-opacity duration-300", open ? "opacity-100" : "pointer-events-none opacity-0")} onClick={() => setOpen(false)}>
        <div className="absolute inset-0 bg-ink/30" />
        <nav aria-label={t.nav.ariaMobile} className={cn("relative ms-auto flex h-full w-full max-w-sm flex-col gap-2 overflow-y-auto bg-white p-8 shadow-2xl transition-transform duration-300", open ? "translate-x-0" : "translate-x-full rtl:-translate-x-full")} onClick={(e) => e.stopPropagation()}>
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: true }} className="border-b py-4 font-serif text-2xl text-ink data-[status=active]:text-primary-hover">{t.nav[n.key]}</Link>
          ))}
          <a href={whatsappLink(t.wa.message)} onClick={() => setOpen(false)} target="_blank" rel="noopener noreferrer" className={cn(btn({ variant: "primary" }), "mt-6")}>{t.nav.cta}</a>
        </nav>
      </div>
    </>
  );
}

export function Footer() {
  const t = useT();
  return (
    <footer className="relative overflow-hidden bg-ink pb-28 pt-16 text-ink-foreground md:pb-12">
      <LeafMotif className="absolute -bottom-16 -start-10 h-72 w-72 text-primary opacity-10" />
      <div className="container-site relative grid gap-12 md:grid-cols-3">
        <div>
          <img src={logoImg} alt={t.site.logoAlt} width={300} height={299} className="h-20 w-20 rounded-full bg-white object-contain" />
          <p className="mt-4 font-serif text-2xl">{t.site.name}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-primary">{t.site.tagline}</p>
          <p className="mt-6 font-serif text-xl italic text-primary">« {t.site.slogan} »</p>
          <p className="mt-2 text-sm opacity-75">{t.footer.about}</p>
        </div>
        <div>
          <p className="eyebrow !text-primary">{t.footer.quick}</p>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="opacity-80 transition hover:text-primary hover:opacity-100">{t.nav[n.key]}</Link></li>)}
            <li><Link to="/mentions-legales" className="opacity-80 transition hover:text-primary hover:opacity-100">{t.footer.legal}</Link></li>
          </ul>
        </div>
        <div className="space-y-4 text-base md:text-lg">
          <p className="eyebrow !text-primary">{t.footer.coordinates}</p>
          <p className="mt-5 flex gap-3 opacity-90"><MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />{t.site.address}</p>
          <a href={SITE.phoneHref} className="flex gap-3 opacity-90 hover:text-primary"><Phone className="mt-1 h-5 w-5 shrink-0 text-primary" /><span dir="ltr">{SITE.phone}</span></a>
          <a href={whatsappLink(t.wa.message)} target="_blank" rel="noopener noreferrer" className="flex gap-3 opacity-90 hover:text-primary"><WhatsAppIcon className="mt-1 h-5 w-5 shrink-0 text-primary" />{t.footer.whatsapp}</a>
          {t.site.hours.map((h) => <p key={h.day} className="opacity-80">{h.day} <bdi dir="ltr">{h.time}</bdi></p>)}
          <div className="flex gap-3 pt-2">
            <a href="https://www.instagram.com/rebecca_guedjmtc/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/40 text-primary hover:bg-primary hover:text-ink"><Instagram className="h-4 w-4" /></a>
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/40 text-primary hover:bg-primary hover:text-ink"><Facebook className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="container-site relative mt-14 border-t border-ink-foreground/15 pt-6 text-xs opacity-70">
        <p>© 2026 {t.site.name} – {t.footer.rights} · <Link to="/mentions-legales" className="underline hover:text-primary">{t.footer.legal}</Link></p>
        <p className="mt-2">{t.footer.disclaimer}</p>
      </div>
    </footer>
  );
}

export function WhatsAppButton() {
  const t = useT();
  return (
    <a href={whatsappLink(t.wa.message)} target="_blank" rel="noopener noreferrer" aria-label={t.wa.aria} className="group fixed bottom-5 right-5 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lift animate-wa-pulse transition-transform duration-300 hover:scale-110 md:h-[60px] md:w-[60px]">
      <WhatsAppIcon className="h-7 w-7 md:h-8 md:w-8" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-4 py-2 text-xs text-ink-foreground opacity-0 transition-opacity group-hover:opacity-100 md:block">{t.wa.tooltip}</span>
    </a>
  );
}

export function CtaFinal() {
  const t = useT();
  return (
    <section className="bg-ink py-20 text-ink-foreground">
      <div className="container-site text-center">
        <p className="eyebrow !text-primary">{t.cta.eyebrow}</p>
        <h2 className="display-lg mt-4 !text-ink-foreground">{t.cta.title}</h2>
        <p className="mx-auto mt-4 max-w-lg opacity-75">{t.cta.text}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={whatsappLink(t.wa.message)} target="_blank" rel="noopener noreferrer" className={btn({ variant: "primary" })}>{t.cta.book}</a>
          <Link to="/contact" className={btn({ variant: "light" })}>{t.cta.form}</Link>
        </div>
      </div>
    </section>
  );
}
