import { IconBrandReact as TechBrandReact, IconBrandTypescript as TechBrandTypescript, IconBrandNextjs as TechBrandNextjs, IconBrandVue as TechBrandVue, IconBrandTailwind as TechBrandTailwind, IconBrandCss3 as TechBrandCss3, IconBrandFramerMotion as TechBrandFramerMotion, IconBrandFigma as TechBrandFigma, IconDevices as TechDevices, IconDeviceMobileBolt as TechDeviceMobileBolt, IconBrandNodejs as TechBrandNodejs, IconBrandPhp as TechBrandPhp, IconBrandGraphql as TechBrandGraphql, IconApi as TechApi, IconBrandMongodb as TechBrandMongodb, IconBrandAws as TechBrandAws, IconBrandVercel as TechBrandVercel, IconBrandGit as TechBrandGit, IconBrandGithub as TechBrandGithub, IconGitMerge as TechGitMerge, IconBrandVscode as TechBrandVscode, IconBrandJavascript as TechBrandJavascript, IconGauge as TechGauge } from "@tabler/icons-react";
import React, { memo, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { IconCode as Code2, IconPalette as Palette, IconDeviceMobile as Smartphone, IconDatabase as Database, IconCloud as Cloud, IconGitBranch as GitBranch, IconBrandFigma as Figma, IconBolt as Zap, IconSparkles as Sparkles, IconTarget as Target, IconAward as Award, IconStar as Star } from "@tabler/icons-react";
import { Card, CardContent } from "./ui/card";
import { useTranslation } from "react-i18next";

const skillCategories = [
  {
    titleKey: "skills.categories.frontend",
    icon: Code2,
    gradient: "from-blue-500 to-cyan-500",
    skills: [
      { name: "React", level: 95, icon: TechBrandReact },
      { name: "TypeScript", level: 90, icon: TechBrandTypescript },
      { name: "Next.js", level: 85, icon: TechBrandNextjs },
      { name: "Vue.js", level: 80, icon: TechBrandVue },
    ],
  },
  {
    titleKey: "skills.categories.styling",
    icon: Palette,
    gradient: "from-purple-500 to-pink-500",
    skills: [
      { name: "Tailwind CSS", level: 95, icon: TechBrandTailwind },
      { name: "CSS/SCSS", level: 90, icon: TechBrandCss3 },
      { name: "Framer Motion", level: 85, icon: TechBrandFramerMotion },
      { name: "Figma", level: 80, icon: TechBrandFigma },
    ],
  },
  {
    titleKey: "skills.categories.mobile",
    icon: Smartphone,
    gradient: "from-green-500 to-emerald-500",
    skills: [
      { name: "React Native", level: 75, icon: TechBrandReact },
      { name: "Responsive Design", level: 95, icon: TechDevices },
      { name: "PWA", level: 80, icon: TechDeviceMobileBolt },
    ],
  },
  {
    titleKey: "skills.categories.backend",
    icon: Database,
    gradient: "from-orange-500 to-red-500",
    skills: [
      { name: "Node.js", level: 80, icon: TechBrandNodejs },
      { name: "PHP", level: 75, icon: TechBrandPhp },
      { name: "GraphQL", level: 75, icon: TechBrandGraphql },
      { name: "REST APIs", level: 85, icon: TechApi },
      { name: "MongoDB", level: 70, icon: TechBrandMongodb },
    ],
  },
  {
    titleKey: "skills.categories.devops",
    icon: Cloud,
    gradient: "from-indigo-500 to-blue-500",
    statusKey: "skills.studying",
    skills: [
      { name: "AWS", level: 30, icon: TechBrandAws },
      { name: "Vercel", level: 90, icon: TechBrandVercel },
    ],
  },
  {
    titleKey: "skills.categories.versionControl",
    icon: GitBranch,
    gradient: "from-gray-500 to-slate-500",
    skills: [
      { name: "Git", level: 95, icon: TechBrandGit },
      { name: "GitHub", level: 90, icon: TechBrandGithub },
      { name: "CI/CD", level: 75, icon: TechGitMerge },
    ],
  },
];

const tools = [
  { name: "VS Code", icon: TechBrandVscode, color: "text-blue-500" },
  { name: "Figma", icon: TechBrandFigma, color: "text-purple-500" },
  { name: "Git", icon: TechBrandGit, color: "text-orange-500" },
  { name: "GitHub", icon: TechBrandGithub, color: "text-foreground" },
  { name: "Vercel", icon: TechBrandVercel, color: "text-foreground" },
  { name: "Performance", icon: TechGauge, color: "text-yellow-500" },
  { name: "JavaScript", icon: TechBrandJavascript, color: "text-yellow-500" },
  { name: "PHP", icon: TechBrandPhp, color: "text-indigo-500" },
  { name: "TypeScript", icon: TechBrandTypescript, color: "text-blue-600" },
  { name: "Node.js", icon: TechBrandNodejs, color: "text-green-600" },
  { name: "Tailwind CSS", icon: TechBrandTailwind, color: "text-cyan-500" },
  { name: "React", icon: TechBrandReact, color: "text-blue-500" },
];

const achievements = [
  { icon: Award, titleKey: "skills.achievements.projects", value: "10+", color: "text-yellow-500" },
  { icon: Star, titleKey: "skills.achievements.years", value: "3+", color: "text-blue-500" },
  { icon: Target, titleKey: "skills.achievements.clients", value: "100%", color: "text-green-500" },
];

const Skills = memo(function Skills() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="section-surface relative overflow-hidden py-20"
    >
      <div className="container max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-purple-500/10 text-primary text-sm font-medium border border-primary/20 mb-4"
          >
            <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
            {t("skills.badge")}
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
            {t("skills.title")}
          </h2>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.titleKey}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 bg-background/50 backdrop-blur-sm rounded-2xl border border-border/50 hover:shadow-xl transition-all duration-300"
            >
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r from-primary/10 to-purple-500/10 mb-3`}
              >
                <achievement.icon className={`w-6 h-6 ${achievement.color}`} />
              </div>
              <div className="text-3xl font-bold text-primary mb-1">
                {achievement.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {t(achievement.titleKey)}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <div className="skills-stack grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.titleKey}
              className="skills-stack__item"
              style={{ "--skill-index": categoryIndex } as React.CSSProperties}
            >
            <motion.div
              key={category.titleKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              whileHover={{ y: -5 }}
              className="skills-stack__motion group h-full"
            >
              <Card className="h-full hover:shadow-2xl transition-all duration-300 border-border/50 group-hover:border-primary/30 bg-background/50 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className={`p-3 bg-gradient-to-r ${category.gradient} rounded-xl group-hover:scale-110 transition-transform duration-300`}
                    >
                      <category.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                      {t(category.titleKey)}
                    </h3>
                    {"statusKey" in category && (
                      <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-indigo-500/20 bg-gradient-to-r from-indigo-500/10 to-blue-500/10 px-2.5 py-1 text-[11px] font-semibold text-indigo-600 shadow-sm dark:text-indigo-300">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-60" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
                        </span>
                        {t(category.statusKey)}
                      </span>
                    )}
                  </div>

                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: skillIndex * 0.1 }}
                        className="space-y-2"
                      >
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <skill.icon aria-hidden="true" className="h-5 w-5 shrink-0 text-muted-foreground" />
                            <span className="font-medium text-sm">
                              {skill.name === "Responsive Design"
                                ? t("skills.skillNames.responsiveDesign")
                                : skill.name}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground font-medium">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="relative">
                          <div className="w-full bg-secondary/50 rounded-full h-2 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 1.5,
                                delay: skillIndex * 0.1 + 0.3,
                                ease: "easeOut",
                              }}
                              className={`h-2 rounded-full bg-gradient-to-r ${category.gradient} relative`}
                            >
                              <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
                            </motion.div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
            </div>
          ))}
        </div>

        {/* Tools Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h3 className="text-2xl font-semibold mb-8 text-foreground">
            {t("skills.favorites")}
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                whileHover="hover"
                variants={{
                  hover: {
                    y: reduceMotion ? 0 : -6,
                    scale: reduceMotion ? 1 : 1.04,
                    boxShadow: "0 14px 30px rgba(109, 62, 185, 0.22)",
                  },
                }}
                className="relative isolate flex cursor-default items-center gap-3 overflow-hidden rounded-2xl border border-border/50 bg-background/50 px-6 py-3 backdrop-blur-sm"
              >
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[inherit] border border-violet-500/50 bg-gradient-to-br from-violet-500/20 via-purple-500/5 to-transparent"
                  initial={{ opacity: 0 }}
                  variants={{ hover: { opacity: 1 } }}
                  transition={{ duration: reduceMotion ? 0 : 0.2 }}
                />
                <motion.span
                  aria-hidden="true"
                  className={`relative grid h-8 w-8 place-items-center rounded-lg bg-violet-500/10 text-xl leading-none ${tool.color}`}
                  variants={{
                    hover: {
                      rotate: reduceMotion ? 0 : index % 2 === 0 ? -12 : 12,
                      scale: reduceMotion ? 1 : 1.18,
                      backgroundColor: "rgba(139, 92, 246, 0.22)",
                    },
                  }}
                  transition={{ type: "spring", stiffness: 430, damping: 18 }}
                >
                  <tool.icon aria-hidden="true" className="h-5 w-5" />
                </motion.span>
                <span className="relative text-sm font-medium text-foreground">
                  {tool.name === "Performance" ? t("skills.tools.performance") : tool.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
});

export default Skills;
