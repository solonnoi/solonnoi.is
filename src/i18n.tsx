import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import * as en from "@/data/content";
import * as da from "@/data/content.da";

export type Lang = "en" | "da";

type LangState = { lang: Lang; setLang: (lang: Lang) => void };
const LangContext = createContext<LangState>({ lang: "en", setLang: () => {} });

const KEY = "lang";

/** ?lang=da in the URL wins, then the visitor's last choice, then their browser language. */
function initialLang(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get("lang");
    if (q === "da" || q === "en") return q;
    const saved = localStorage.getItem(KEY);
    if (saved === "da" || saved === "en") return saved;
  } catch {
    /* storage can be unavailable */
  }
  return navigator.language?.toLowerCase().startsWith("da") ? "da" : "en";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    // An explicit ?lang= link sticks for the rest of the visit.
    try {
      if (new URLSearchParams(window.location.search).get("lang")) localStorage.setItem(KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

/** Inline UI strings: t("English", "Dansk"). */
export function useT() {
  const { lang } = useLang();
  return useCallback((enText: string, daText: string) => (lang === "da" ? daText : enText), [lang]);
}

/** The site's copy in the current language. Shared facts (site, links) come from content.ts. */
export function useContent() {
  const { lang } = useLang();
  return lang === "da"
    ? { site: en.site, navigation: da.navigation, hero: { ...en.hero, ...da.hero }, about: da.about, experience: da.experience, projects: da.projects, education: da.education }
    : { site: en.site, navigation: en.navigation, hero: en.hero, about: en.about, experience: en.experience, projects: en.projects, education: en.education };
}
