import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { IconMenu as Menu, IconX as X, IconSparkles as Sparkles, IconCode as Code, IconUser as User, IconBriefcase as Briefcase, IconMail as Mail } from "@tabler/icons-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "./ui/button";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import "../styles/navigation.css";

export default function Header() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { href: "#hero", label: t("header.nav.home"), mobileDescription: t("header.mobileNav.home"), icon: Sparkles },
    { href: "#about", label: t("header.nav.about"), mobileDescription: t("header.mobileNav.about"), icon: User },
    { href: "#experience", label: t("header.nav.experience"), mobileDescription: t("header.mobileNav.experience"), icon: Briefcase },
    { href: "#projects", label: t("header.nav.projects"), mobileDescription: t("header.mobileNav.projects"), icon: Briefcase },
    { href: "#skills", label: t("header.nav.skills"), mobileDescription: t("header.mobileNav.skills"), icon: Code },
    { href: "#contact", label: t("header.nav.contact"), mobileDescription: t("header.mobileNav.contact"), icon: Mail },
  ];
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (location.pathname.startsWith("/projects/")) setActiveSection("projects");
  }, [location.pathname]);

  useEffect(() => {
    let frame = 0;
    const updateSection = () => {
      frame = 0;
      const sections = navItems.map((item) => item.href.substring(1));

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { top, bottom } = element.getBoundingClientRect();
          if (top <= 100 && bottom > 100) {
            setActiveSection(section);
            break;
          }
        }
      }

      setIsScrolled(window.scrollY > 20);
    };

    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateSection);
    };
    updateSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousDocumentOverflow = document.documentElement.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousDocumentOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const scrollToSection = (href: string) => {
    setIsOpen(false);
    if (location.pathname !== "/") {
      navigate(`/${href}`);
      return;
    }

    const element = document.getElementById(href.slice(1));
    if (element) {
      requestAnimationFrame(() => {
        element.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    }
  };

  return (
    <motion.header
      initial={reduceMotion ? false : { y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.6 }}
      data-scrolled={isScrolled}
      data-menu-open={isOpen}
      className="site-navigation fixed top-0 w-full z-50"
    >
      <div className="container flex items-center justify-between h-16 sm:h-18 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link to="/" className="site-brand flex items-center gap-1 min-[390px]:gap-3 group">
            <div className="relative">
              <img
                src="/logo-p-escuro.png"
                alt=""
                aria-hidden="true"
                className="h-8 w-8 rounded-xl object-cover transition-transform duration-300 group-hover:scale-110 sm:h-10 sm:w-10"
              />
            </div>
            <span className="text-sm min-[390px]:text-lg sm:text-xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent group-hover:from-primary/90 group-hover:to-purple-600/90 transition-colors duration-300">
              Patrick Dutra
            </span>
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="ml-auto hidden md:flex items-center gap-1 lg:gap-2 xl:gap-3">
          {navItems.map((item, index) => (
            <motion.button
              key={item.href}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                transition: { delay: index * 0.1, duration: 0.5 },
              }}
              whileHover={item.href === "#hero" ? "hover" : { scale: 1.1, y: -3 }}
              whileFocus={item.href === "#hero" ? "hover" : undefined}
              variants={{
                hover: {
                  y: reduceMotion ? 0 : -6,
                  scale: reduceMotion ? 1 : 1.04,
                  boxShadow: "0 14px 30px rgba(109, 62, 185, 0.22)",
                  transition: { type: "spring", stiffness: 380, damping: 26 },
                },
              }}
              transition={{ type: "spring", stiffness: 380, damping: 26 }}
              onClick={() => scrollToSection(item.href)}
              className={`group relative isolate px-1.5 lg:px-3 xl:px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-300 ${
                activeSection === item.href.substring(1)
                  ? "text-primary bg-primary/10 shadow-lg"
                  : "text-muted-foreground hover:text-primary hover:bg-primary/5 hover:shadow-lg"
              }`}
            >
              <div className="relative z-10 flex items-center gap-2">
                <motion.span
                  aria-hidden="true"
                  className="hidden lg:grid h-4 w-4 place-items-center rounded-md"
                  variants={{
                    hover: {
                      rotate: reduceMotion ? 0 : -12,
                      scale: reduceMotion ? 1 : 1.18,
                      backgroundColor: "rgba(139, 92, 246, 0.22)",
                    },
                  }}
                  transition={{ type: "spring", stiffness: 430, damping: 18 }}
                >
                  <item.icon className="h-4 w-4" />
                </motion.span>
                <span>{item.label}</span>
              </div>

              {/* Active indicator */}
              {activeSection === item.href.substring(1) && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-xl border border-primary/20"
                  initial={false}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}

              {/* Hover effect */}
              {item.href === "#hero" ? (
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[inherit] border border-violet-500/50 bg-gradient-to-br from-violet-500/20 via-purple-500/5 to-transparent"
                  initial={{ opacity: 0 }}
                  variants={{ hover: { opacity: 1 } }}
                  transition={{ duration: reduceMotion ? 0 : 0.2 }}
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-purple-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              )}
            </motion.button>
          ))}

        </nav>

        <div className="flex shrink-0 items-center gap-1 min-[360px]:gap-2 md:ml-2 md:border-l md:border-border/50 md:pl-2 xl:ml-7 xl:pl-4">
          <LanguageToggle />
          <ThemeToggle />
          <motion.div className="md:hidden" whileTap={{ scale: 0.95 }}>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={t("header.menuToggle")}
              className="h-10 w-10 bg-background/50 backdrop-blur-sm border border-border/50 hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="h-5 w-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="h-5 w-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden min-h-[calc(100dvh-4rem)] max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-border/50 bg-background/95 backdrop-blur-xl sm:min-h-[calc(100dvh-4.5rem)] sm:max-h-[calc(100dvh-4.5rem)]"
          >
            <nav className="container py-6 px-4 sm:px-6 lg:px-8">
              <div className="grid gap-2">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    onClick={() => scrollToSection(item.href)}
                    className={`group flex items-center gap-4 w-full p-4 rounded-2xl transition-all duration-300 ${
                      activeSection === item.href.substring(1)
                        ? "text-primary bg-gradient-to-r from-primary/10 to-purple-500/10 border border-primary/20 shadow-lg"
                        : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                    }`}
                  >
                    <div
                      className={`p-2 rounded-xl transition-all duration-300 ${
                        activeSection === item.href.substring(1)
                          ? "bg-gradient-to-r from-primary to-purple-600 text-white"
                          : "bg-muted group-hover:bg-primary/10"
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <div className="font-medium">{item.label}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {item.mobileDescription}
                      </div>
                    </div>

                    {/* Active indicator */}
                    {activeSection === item.href.substring(1) && (
                      <motion.div
                        className="ml-auto w-2 h-2 bg-primary rounded-full"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Mobile footer */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.3 }}
                className="mt-6 pt-6 border-t border-border/50 text-center"
              >
                <p className="text-sm text-muted-foreground">
                  {t("header.mobileFooter")}
                </p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
