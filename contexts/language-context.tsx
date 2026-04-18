"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { translations, type TranslationType } from "@/lib/translations";

interface LanguageContextType {
  lang: string;
  setLang: (lang: string) => void;
  t: TranslationType;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState("fr");

  useEffect(() => {
    const stored = window.localStorage.getItem("hardtek.lang");
    if (stored && translations[stored]) {
      setLang(stored);
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("hardtek.lang", lang);
      document.documentElement.setAttribute("lang", lang);
    } catch {
      /* noop */
    }
  }, [lang]);

  const value = useMemo(() => {
    return {
      lang,
      setLang,
      t: translations[lang] || translations.fr,
    };
  }, [lang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
