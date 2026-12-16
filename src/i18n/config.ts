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
    fallbackLng: "en",
    supportedLngs: ["en", "pt"],
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
    detection: {
      order: ["localStorage"],
      // The old i18nextLng key was automatically set to Portuguese on every load.
      lookupLocalStorage: "portfolio.language",
      caches: ["localStorage"],
    },
  });

export default i18n;
