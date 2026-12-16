import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IconSun as Sun, IconMoon as Moon } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";
import { flushSync } from "react-dom";
import AnimatedIconButton from "./ui/animated-icon-button";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

export default function ThemeToggle() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const transitionInProgress = useRef(false);

  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem("theme") as "dark" | "light" | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");

    // Listen for changes in system preference
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem("theme")) {
        const newTheme = e.matches ? "dark" : "light";
        setTheme(newTheme);
        document.documentElement.classList.toggle("dark", newTheme === "dark");
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const applyTheme = (newTheme: "dark" | "light") => {
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);
  };

  const toggleTheme = () => {
    if (transitionInProgress.current) return;

    const newTheme = theme === "dark" ? "light" : "dark";
    const documentWithTransition = document as ViewTransitionDocument;
    if (reduceMotion || !documentWithTransition.startViewTransition) {
      applyTheme(newTheme);
      return;
    }

    const root = document.documentElement;
    root.dataset.themeVt = "circle";
    root.style.setProperty("--theme-vt-origin", "50% 100%");
    transitionInProgress.current = true;

    const viewTransition = documentWithTransition.startViewTransition(() => {
      flushSync(() => applyTheme(newTheme));
    });

    const cleanup = () => {
      delete root.dataset.themeVt;
      root.style.removeProperty("--theme-vt-origin");
      transitionInProgress.current = false;
    };
    void viewTransition.finished.then(cleanup, cleanup);
  };

  return (
    <>
      <AnimatedIconButton
        onClick={toggleTheme}
        aria-label={t("theme.switchTo", {
          mode: t(theme === "dark" ? "theme.modes.light" : "theme.modes.dark"),
        })}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={theme}
            initial={{ opacity: 0, filter: "blur(6px)", scale: 0.8 }}
            animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
            exit={{ opacity: 0, filter: "blur(6px)", scale: 1.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.24,
              ease: "easeOut",
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </motion.div>
        </AnimatePresence>

        <span className="sr-only">{t("theme.toggle")}</span>
      </AnimatedIconButton>
    </>
  );
}
