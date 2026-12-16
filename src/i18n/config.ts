import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import ptTranslations from "./locales/pt.json";
import enTranslations from "./locales/en.json";

const resources = {
  pt: {
    translation: ptTranslations,
  },
  en: {
    translation: enTranslations,
  },
};

i18n
  .on("languageChanged", (language) => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  })
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "pt",
    supportedLngs: ["pt", "en"],
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
    detection: {
      order: ["localStorage"],
      // The previous key also stored English automatically on first visit.
      lookupLocalStorage: "portfolio.selectedLanguage",
      caches: [],
    },
  });

export function selectLanguage(language: "pt" | "en") {
  try {
    localStorage.setItem("portfolio.selectedLanguage", language);
  } catch {
    // Language switching still works when storage is unavailable.
  }
  return i18n.changeLanguage(language);
}

export default i18n;
