import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Button } from "./ui/button";

export default function LanguageToggle() {
  const { i18n, t } = useTranslation();
  const currentLanguage = i18n.resolvedLanguage || i18n.language;
  const isPortuguese = currentLanguage.startsWith("pt");

  const toggleLanguage = () => {
    const newLanguage = isPortuguese ? "en" : "pt";
    i18n.changeLanguage(newLanguage);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleLanguage}
      className="relative overflow-hidden"
      aria-label={t("language.switchTo", {
        language: t(isPortuguese ? "language.names.english" : "language.names.portuguese"),
      })}
    >
      <motion.div
        initial={false}
        animate={{
          scale: isPortuguese ? 1 : 0,
          rotate: isPortuguese ? 0 : 180,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="absolute inset-0 flex items-center justify-center text-lg"
      >
        🇧🇷
      </motion.div>

      <motion.div
        initial={false}
        animate={{
          scale: isPortuguese ? 0 : 1,
          rotate: isPortuguese ? -180 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="absolute inset-0 flex items-center justify-center text-lg"
      >
        🇺🇸
      </motion.div>

      <span className="sr-only">{t("language.toggle")}</span>
    </Button>
  );
}
