"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { dictionaries } from "@/lib/dictionaries";

type Locale = "en" | "ar";

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Retrieve saved locale from localStorage if available
    const savedLocale = localStorage.getItem("jybli-locale") as Locale;
    if (savedLocale && (savedLocale === "en" || savedLocale === "ar")) {
      setLocaleState(savedLocale);
    }
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem("jybli-locale", newLocale);
  };

  useEffect(() => {
    // Update HTML dir attribute for RTL support
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = locale;
    
    // Add a class to body for potential CSS overrides
    if (locale === "ar") {
      document.body.classList.add("rtl");
      document.body.classList.remove("ltr");
    } else {
      document.body.classList.add("ltr");
      document.body.classList.remove("rtl");
    }
  }, [locale]);

  // Helper function to resolve nested object paths
  // Using 'any' type for simplicity to navigate dictionary
  const resolvePath = (object: any, path: string, defaultValue: string) => {
    return path.split('.').reduce((o, p) => o ? o[p] : defaultValue, object) || defaultValue;
  };

  const t = (key: string) => {
    const dictionary = dictionaries[locale];
    // Fallback to English if key doesn't exist in Arabic
    const englishDictionary = dictionaries.en;
    
    const value = resolvePath(dictionary, key, "");
    if (!value && locale !== "en") {
      return resolvePath(englishDictionary, key, key);
    }
    return value || key;
  };

  // Removed the early return to ensure Provider renders during SSR

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
