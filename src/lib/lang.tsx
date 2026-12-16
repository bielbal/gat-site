import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

export type Lang = "pt" | "en";

const KEY = "gat-lang";

function persist(lang: Lang) {
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    /* ignora */
  }
  document.cookie = `${KEY}=${lang}; Path=/; Max-Age=${60 * 60 * 24 * 365}; SameSite=Lax`;
}

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "pt",
  setLang: () => {},
});

export function LangProvider({ initial, children }: { initial: Lang; children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial);
  const first = useRef(true);

  // Primeira visita: adota localStorage/navegador (script inline já marcou o <html>).
  useEffect(() => {
    const attr = document.documentElement.getAttribute("data-lang");
    if ((attr === "pt" || attr === "en") && attr !== lang) setLangState(attr);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    if (first.current) {
      first.current = false;
      return;
    }
    persist(lang);
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

/** Atalho: pick(pt, en) conforme o idioma atual. */
export function usePick() {
  const { lang } = useLang();
  return useCallback((pt: string, en: string) => (lang === "pt" ? pt : en), [lang]);
}
