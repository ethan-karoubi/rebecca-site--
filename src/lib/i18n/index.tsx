import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { fr, type Dict } from "./fr";
import { he } from "./he";

export type Lang = "fr" | "he";
export type Dir = "ltr" | "rtl";

export { fr, he };
export type { Dict };

const DICTS: Record<Lang, Dict> = { fr, he };
const STORAGE_KEY = "lang";
const isLang = (v: unknown): v is Lang => v === "fr" || v === "he";

type LangContextValue = {
  lang: Lang;
  dir: Dir;
  t: Dict;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
};

// Valeur par défaut = français : les composants rendus hors du fournisseur
// (ex. page d'erreur de la racine) restent utilisables.
const LangContext = createContext<LangContextValue>({
  lang: "fr",
  dir: "ltr",
  t: fr,
  setLang: () => {},
  toggleLang: () => {},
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

  const dir: Dir = lang === "he" ? "rtl" : "ltr";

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

  const toggleLang = useCallback(() => setLang(lang === "fr" ? "he" : "fr"), [lang, setLang]);

  const value = useMemo<LangContextValue>(
    () => ({ lang, dir, t: DICTS[lang], setLang, toggleLang }),
    [lang, dir, setLang, toggleLang],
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
