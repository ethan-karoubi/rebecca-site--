import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { fr, type Dict } from "./fr";
import { en } from "./en";
import { he } from "./he";

export { fr, en, he };
export type { Dict };

/**
 * Langues disponibles. Pour en ajouter une (ex. l'anglais) :
 *  1. créer src/lib/i18n/en.ts (copie de fr.ts, traduite) ;
 *  2. l'ajouter ici (code, nom écrit dans sa propre langue, direction du texte) et dans DICTS ;
 *  3. ajouter son drapeau dans FLAGS (src/components/site/Layout.tsx).
 * Le menu de langues, la mémorisation du choix et la direction du texte s'adaptent tout seuls.
 */
export const LANGUAGES = [
  { code: "fr", label: "Français", dir: "ltr" },
  { code: "en", label: "English", dir: "ltr" },
  { code: "he", label: "עברית", dir: "rtl" },
] as const;

export type Lang = (typeof LANGUAGES)[number]["code"];
export type Dir = (typeof LANGUAGES)[number]["dir"];

const DICTS: Record<Lang, Dict> = { fr, en, he };
const STORAGE_KEY = "lang";
const isLang = (v: unknown): v is Lang => LANGUAGES.some((l) => l.code === v);
const dirOf = (lang: Lang): Dir => LANGUAGES.find((l) => l.code === lang)?.dir ?? "ltr";

/** Script exécuté avant l'affichage : applique la langue mémorisée (lang + dir) pour éviter un saut de mise en page. */
export const LANG_BOOT_SCRIPT = `try{var D=${JSON.stringify(Object.fromEntries(LANGUAGES.map((l) => [l.code, l.dir])))},l=localStorage.getItem(${JSON.stringify(STORAGE_KEY)});if(D[l]){document.documentElement.lang=l;document.documentElement.dir=D[l]}}catch(e){}`;

type LangContextValue = {
  lang: Lang;
  dir: Dir;
  t: Dict;
  setLang: (lang: Lang) => void;
};

// Valeur par défaut = français : les composants rendus hors du fournisseur
// (ex. page d'erreur de la racine) restent utilisables.
const LangContext = createContext<LangContextValue>({
  lang: "fr",
  dir: "ltr",
  t: fr,
  setLang: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  // Toujours « fr » au premier rendu (serveur et client) pour éviter tout écart d'hydratation ;
  // la langue mémorisée est appliquée juste après.
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    try {
      const fromUrl = new URLSearchParams(window.location.search).get("lang");
      const fromStorage = window.localStorage.getItem(STORAGE_KEY);
      const next = isLang(fromUrl) ? fromUrl : isLang(fromStorage) ? fromStorage : null;
      if (next) {
        setLangState(next);
        if (isLang(fromUrl)) window.localStorage.setItem(STORAGE_KEY, fromUrl);
      }
    } catch {
      /* stockage indisponible : on reste en français */
    }
  }, []);

  const dir: Dir = dirOf(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignoré */
    }
  }, []);

  const value = useMemo<LangContextValue>(
    () => ({ lang, dir, t: DICTS[lang], setLang }),
    [lang, dir, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

/** Raccourci : le dictionnaire de la langue courante. */
export const useT = () => useContext(LangContext).t;

/** Met à jour le titre et la description de la page quand la langue change (côté navigateur). */
export function usePageMeta(meta: { title: string; description: string }) {
  const { title, description } = meta;
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}
