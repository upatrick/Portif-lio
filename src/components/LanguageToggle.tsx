import React from "react";
import { useTranslation } from "react-i18next";
import { selectLanguage } from "../i18n/config";
import "../styles/language-toggle.css";

export default function LanguageToggle() {
  const { i18n, t } = useTranslation();
  const isPortuguese = (i18n.resolvedLanguage || i18n.language).startsWith("pt");
  const label = t("language.switchTo", {
    language: t(isPortuguese ? "language.names.english" : "language.names.portuguese"),
  });

  return (
    <button
      type="button"
      className="language-toggle"
      data-language={isPortuguese ? "pt" : "en"}
      onClick={() => selectLanguage(isPortuguese ? "en" : "pt")}
      aria-label={label}
      title={label}
    >
      <span className="language-toggle__track" aria-hidden="true">
        <span className="language-toggle__code">EN</span>
        <span className="language-toggle__code">PT</span>
        <span className="language-toggle__flag">
          <svg viewBox="0 0 24 24">
            <path fill="#009b3a" d="M0 0h24v24H0z" />
            <path fill="#ffdf00" d="M.5 12 12 4l11.5 8L12 20z" />
            <circle cx="12" cy="12" r="5" fill="#002776" />
            <path stroke="white" fill="none" d="M7.3 10.5q5-.6 9 3.7" />
            <path fill="white" d="M10 13h1v1h-1zm3 1h1v1h-1zm1-5h1v1h-1z" />
          </svg>
          <svg viewBox="0 0 24 24">
            <path fill="white" d="M0 0h24v24H0z" />
            <path stroke="#bf1932" strokeWidth="1.85" d="M0 1h24M0 4.67h24M0 8.33h24M0 12h24M0 15.67h24M0 19.33h24M0 23h24" />
            <path fill="#253974" d="M0 0h13v13H0z" />
            <path stroke="white" strokeWidth="1.3" strokeDasharray="1.2 2" d="M4 2h8M2 5h10M1 8h11M2 11h10" />
          </svg>
        </span>
      </span>
    </button>
  );
}
