import React, { memo, useCallback } from "react";
import { motion } from "framer-motion";
import { IconBrandGithub as Github, IconBrandLinkedin as Linkedin, IconHeart as Heart, IconArrowUp as ArrowUp, IconSparkles as Sparkles, IconMail as Mail, IconMessageCircle as MessageCircle, IconMapPin as MapPin, IconPhone as Phone, IconCode as Code, IconBriefcase as Briefcase, IconCoffee as Coffee, IconBolt as Zap } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";
import { Button } from "./ui/button";

const linkedinUrl = "https://www.linkedin.com/in/patrick-dutra-791b43237/";
const emailAddress = "patrickdutra100@hotmail.com";
const emailUrl = `mailto:${emailAddress}`;

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/upatrick",
    label: "GitHub",
    gradient: "from-gray-600 to-gray-800",
    hoverColor: "hover:text-gray-900 dark:hover:text-gray-100",
  },
  {
    icon: Linkedin,
    href: linkedinUrl,
    label: "LinkedIn",
    gradient: "from-blue-600 to-blue-800",
    hoverColor: "hover:text-blue-600",
  },
];

const footerLinks = [
  {
    titleKey: "footer.navigation",
    icon: Sparkles,
    links: [
      { labelKey: "header.nav.home", href: "#hero" },
      { labelKey: "header.nav.about", href: "#about" },
      { labelKey: "header.nav.experience", href: "#experience" },
      { labelKey: "header.nav.projects", href: "#projects" },
      { labelKey: "header.nav.skills", href: "#skills" },
      { labelKey: "header.nav.contact", href: "#contact" },
    ],
  },
  {
    titleKey: "footer.letsTalk",
    icon: MessageCircle,
    links: [
      { labelKey: "footer.contactLinks.form", href: "#contact" },
      { labelKey: "footer.contactLinks.email", href: emailUrl },
      { labelKey: "footer.contactLinks.linkedin", href: linkedinUrl },
      { labelKey: "footer.contactLinks.cv", href: "/cv_.pdf", download: "Patrick_Dutra_CV.pdf" },
    ],
  },
];

const quickContact = [
  {
    icon: Mail,
    labelKey: "contact.info.email.label",
    value: emailAddress,
    valueKey: undefined,
    href: emailUrl,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Phone,
    labelKey: "footer.phone",
    value: "+55 (12) 981706484",
    valueKey: undefined,
    href: "tel:+5512981706484",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: MapPin,
    labelKey: "footer.location",
    value: undefined,
    valueKey: "footer.locationValue",
    href: "#",
    gradient: "from-purple-500 to-pink-500",
  },
];

const stats = [
  { icon: Code, labelKey: "footer.stats.projects", value: "10+" },
  { icon: Coffee, labelKey: "footer.stats.coffee", value: "∞" },
  { icon: Zap, labelKey: "footer.stats.commits", value: "1000+" },
];

const Footer = memo(function Footer() {
  const { t } = useTranslation();
  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <footer id="footer" className="section-surface relative overflow-hidden">
      {/* Background Effects */}
      <div className="section-backdrop pointer-events-none absolute inset-0 hidden md:block">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-purple-500/5" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="container relative max-w-6xl px-4 py-4 sm:px-6 md:py-16 lg:px-8 lg:py-20">
        {/* Main Content */}
        <div className="mb-12 hidden grid-cols-1 gap-8 lg:grid lg:grid-cols-12 lg:gap-12 md:grid">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/logo-p-escuro.png"
                alt=""
                aria-hidden="true"
                className="h-10 w-10 rounded-xl object-cover"
              />
              <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                Patrick Dutra
              </h3>
            </div>

            <p className="text-muted-foreground mb-8 leading-relaxed text-base">
              {t("footer.description")}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.labelKey}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center p-4 bg-background/50 backdrop-blur-sm rounded-xl border border-border/50"
                >
                  <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                  <div className="text-lg font-bold text-primary">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{t(stat.labelKey)}</div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`group flex items-center justify-center w-12 h-12 bg-background/50 backdrop-blur-sm rounded-xl border border-border/50 hover:shadow-xl hover:border-primary/30 transition-all duration-300 ${social.hoverColor}`}
                >
                  <div
                    className={`p-2 bg-gradient-to-r ${social.gradient} rounded-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <social.icon className="h-4 w-4 text-white" />
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Sections */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 sm:gap-6">
            {footerLinks.map((section, sectionIndex) => (
              <motion.div
                key={section.titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
              >
                <div className="mb-3 flex items-center gap-2 sm:mb-4">
                  <div className="p-1.5 bg-primary/10 rounded-lg">
                    <section.icon className="w-4 h-4 text-primary" />
                  </div>
                  <h4 className="font-semibold text-base">{t(section.titleKey)}</h4>
                </div>
                <ul className="space-y-1.5">
                  {section.links.map((link, linkIndex) => (
                    <motion.li
                      key={link.labelKey}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: sectionIndex * 0.1 + linkIndex * 0.05,
                      }}
                    >
                      <a
                          href={link.href.startsWith("#") ? `/${link.href}` : link.href}
                        download={"download" in link ? link.download : undefined}
                        className="flex min-h-9 items-center rounded-lg px-2 text-xs leading-5 text-muted-foreground transition-all duration-300 hover:translate-x-1 hover:bg-primary/5 hover:text-primary sm:text-sm"
                      >
                        {t(link.labelKey)}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Quick Contact */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <h4 className="mb-4 flex items-center gap-2 text-base font-semibold sm:mb-6 sm:text-lg">
              <Mail className="w-5 h-5 text-primary" />
              {t("footer.quickContact")}
            </h4>
            <div className="space-y-4">
              {quickContact.map((contact, index) => (
                <motion.a
                  key={contact.labelKey || "email"}
                  href={contact.href}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="group block rounded-xl border border-border/50 bg-background/50 p-3 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:shadow-xl sm:p-4"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 bg-gradient-to-r ${contact.gradient} rounded-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <contact.icon className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm group-hover:text-primary transition-colors">
                        {t(contact.labelKey)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {contact.valueKey ? t(contact.valueKey) : contact.value}
                      </div>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col items-center justify-center border-t border-border/50 py-4 text-center text-sm text-muted-foreground md:flex-row md:justify-between md:pt-8 md:text-left"
        >
          <div className="flex items-center">
            <span>© 2026 Patrick Dutra</span>
          </div>

          <div className="hidden items-center gap-6 md:flex">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button
                variant="ghost"
                size="icon"
                onClick={scrollToTop}
                className="h-12 w-12 bg-background/50 backdrop-blur-sm border border-border/50 hover:shadow-xl hover:border-primary/30 transition-all duration-300"
                aria-label={t("footer.backToTop")}
              >
                <ArrowUp className="h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
});

export default Footer;
