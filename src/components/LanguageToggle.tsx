import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import AnimatedIconButton from "./ui/animated-icon-button";

export default function LanguageToggle() {
  const { i18n, t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const currentLanguage = i18n.resolvedLanguage || i18n.language;
  const isPortuguese = currentLanguage.startsWith("pt");

  const toggleLanguage = () => {
    const newLanguage = isPortuguese ? "en" : "pt";
    i18n.changeLanguage(newLanguage);
  };

  return (
      <AnimatedIconButton
        rotateIcon={false}
        onClick={toggleLanguage}
        aria-label={t("language.switchTo", {
          language: t(isPortuguese ? "language.names.english" : "language.names.portuguese"),
        })}
      >
        <motion.div
          initial={false}
          animate={{
            scale: isPortuguese ? 1 : 0,
          }}
          transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center text-lg"
        >
          🇧🇷
        </motion.div>

        <motion.div
          initial={false}
          animate={{
            scale: isPortuguese ? 0 : 1,
          }}
          transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center text-lg"
        >
          🇺🇸
        </motion.div>

        <span className="sr-only">{t("language.toggle")}</span>
      </AnimatedIconButton>
  );
}
