import React, { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { IconBuildingSkyscraper as Building2, IconCode as Code, IconBriefcase as Briefcase, IconExternalLink as ExternalLink, IconLayoutGrid as LayoutGrid, IconGauge as Gauge, IconRocket as Rocket, IconUsers as Users, IconBolt as Zap, type Icon as LucideIcon } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";
import { useCardStack } from "../lib/useCardStack";

interface ExperienceItem {
  company: string;
  translationKey: string;
  icon: React.ReactNode;
  highlightIcons: LucideIcon[];
  current?: boolean;
}

const experiences: ExperienceItem[] = [
  {
    company: "Estrela do Lar",
    translationKey: "experience.items.estrelaDeveloper",
    icon: <Briefcase className="w-5 h-5" />,
    highlightIcons: [Code, Zap, Rocket],
  },
  {
    company: "Johnson & Johnson",
    translationKey: "experience.items.jnjDeveloper",
    icon: <Code className="w-5 h-5" />,
    highlightIcons: [Code, LayoutGrid, Gauge],
  },
  {
    company: "Johnson & Johnson",
    translationKey: "experience.items.jnjAssistant",
    icon: <Building2 className="w-5 h-5" />,
    highlightIcons: [Building2, Briefcase, Users],
  },
];

export default function Experience() {
  const { t } = useTranslation();
  const timelineRef = useRef<HTMLDivElement>(null);
  const stackRef = useCardStack();
  const [percentage, setPercentage] = useState(0);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.0001,
  });
  const indicatorTop = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(smoothProgress, "change", (value) => {
    setPercentage(Math.round(Math.min(1, Math.max(0, value)) * 100));
  });

  return (
    <section id="experience" className="py-16">
      <div className="container max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            {t("experience.title")}
          </h2>
        </motion.div>

        <div ref={timelineRef} className="relative md:grid md:grid-cols-[3rem_minmax(0,1fr)] md:gap-4">
          <div className="relative hidden md:block">
            <div
              role="progressbar"
              aria-label={t("experience.readingProgress")}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percentage}
              className="absolute inset-0 flex justify-center text-primary"
            >
              <div className="relative h-full w-0.5 overflow-hidden rounded-full bg-primary/15">
                <motion.div
                  className="absolute inset-0 origin-top rounded-full bg-primary"
                  style={{ scaleY: smoothProgress }}
                />
              </div>
              <motion.span
                className="absolute left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border bg-background px-1.5 py-1 text-[10px] font-medium tabular-nums md:text-xs"
                style={{ top: indicatorTop }}
                aria-hidden="true"
              >
                {percentage}%
              </motion.span>
            </div>
          </div>

          <div ref={stackRef} className="experience-stack space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="experience-stack__item relative"
                style={{ "--experience-index": index } as React.CSSProperties}
              >
                <motion.div
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="relative min-w-0 md:pl-16">
                    <div className="mb-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary md:absolute md:left-0 md:top-0">
                          {exp.icon}
                        </div>
                        <h3 className="text-xl font-semibold text-primary">
                          {exp.company}
                        </h3>
                      </div>
                      {exp.current && (
                        <span className="inline-flex w-fit self-start items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                          {t("experience.current")}
                        </span>
                      )}
                    </div>

                    <h4 className="text-lg font-medium text-muted-foreground mb-1">
                      {t(`${exp.translationKey}.position`)}
                    </h4>

                    <p className="text-sm text-muted-foreground mb-3">
                      {t(`${exp.translationKey}.period`)}
                    </p>

                    <p className="mb-4 max-w-2xl text-base leading-relaxed text-foreground">
                      {t(`${exp.translationKey}.summary`)}
                    </p>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {(
                        t(`${exp.translationKey}.highlights`, {
                          returnObjects: true,
                        }) as { title: string; text: string }[]
                      ).map((highlight, highlightIndex) => {
                        const HighlightIcon =
                          exp.highlightIcons[highlightIndex] ?? Users;

                        return (
                          <div
                            key={highlight.title}
                            className="group flex gap-3 rounded-xl border border-border/70 bg-background/70 p-3.5 transition-colors duration-200 hover:border-primary/30 hover:bg-primary/[0.035]"
                          >
                            <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                              <HighlightIcon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <h5 className="mb-0.5 text-sm font-semibold text-foreground">
                                {highlight.title}
                              </h5>
                              <p className="text-xs leading-5 text-muted-foreground">
                                {highlight.text}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="https://www.linkedin.com/in/patrick-dutra-791b43237/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200 font-medium"
          >
            {t("experience.linkedin")}
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
