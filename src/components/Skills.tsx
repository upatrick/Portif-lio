import React, { memo, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Smartphone,
  Database,
  Cloud,
  GitBranch,
  Figma,
  Zap,
  Sparkles,
  Target,
  Award,
  Star,
} from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { useTranslation } from "react-i18next";

const skillCategories = [
  {
    titleKey: "skills.categories.frontend",
    icon: Code2,
    gradient: "from-blue-500 to-cyan-500",
    skills: [
      { name: "React", level: 95, icon: "⚛️" },
      { name: "TypeScript", level: 90, icon: "🔷" },
      { name: "Next.js", level: 85, icon: "▲" },
      { name: "Vue.js", level: 80, icon: "💚" },
    ],
  },
  {
    titleKey: "skills.categories.styling",
    icon: Palette,
    gradient: "from-purple-500 to-pink-500",
    skills: [
      { name: "Tailwind CSS", level: 95, icon: "🎨" },
      { name: "CSS/SCSS", level: 90, icon: "💅" },
      { name: "Framer Motion", level: 85, icon: "🎭" },
      { name: "Figma", level: 80, icon: "🎯" },
    ],
  },
  {
    titleKey: "skills.categories.mobile",
    icon: Smartphone,
    gradient: "from-green-500 to-emerald-500",
    skills: [
      { name: "React Native", level: 75, icon: "📱" },
      { name: "Responsive Design", level: 95, icon: "📐" },
      { name: "PWA", level: 80, icon: "⚡" },
    ],
  },
  {
    titleKey: "skills.categories.backend",
    icon: Database,
    gradient: "from-orange-500 to-red-500",
    skills: [
      { name: "Node.js", level: 80, icon: "🟢" },
      { name: "PHP", level: 75, icon: "🐘" },
      { name: "GraphQL", level: 75, icon: "🔺" },
      { name: "REST APIs", level: 85, icon: "🔗" },
      { name: "MongoDB", level: 70, icon: "🍃" },
    ],
  },
  {
    titleKey: "skills.categories.devops",
    icon: Cloud,
    gradient: "from-indigo-500 to-blue-500",
    statusKey: "skills.studying",
    skills: [
      { name: "AWS", level: 30, icon: "☁️" },
      { name: "Vercel", level: 90, icon: "▲" },
    ],
  },
  {
    titleKey: "skills.categories.versionControl",
    icon: GitBranch,
    gradient: "from-gray-500 to-slate-500",
    skills: [
      { name: "Git", level: 95, icon: "📚" },
      { name: "GitHub", level: 90, icon: "🐙" },
      { name: "CI/CD", level: 75, icon: "🔄" },
    ],
  },
];

const tools = [
  { name: "VS Code", icon: "💻", color: "text-blue-500" },
  { name: "Figma", icon: Figma, color: "text-purple-500" },
  { name: "Git", icon: GitBranch, color: "text-orange-500" },
  { name: "GitHub", icon: "🐙", color: "text-gray-800" },
  { name: "Vercel", icon: Cloud, color: "text-black" },
  { name: "Performance", icon: Zap, color: "text-yellow-500" },
  { name: "JavaScript", icon: "💛", color: "text-yellow-500" },
  { name: "PHP", icon: "🐘", color: "text-indigo-500" },
  { name: "TypeScript", icon: "🔷", color: "text-blue-600" },
  { name: "Node.js", icon: "🟢", color: "text-green-600" },
  { name: "Tailwind CSS", icon: "🎨", color: "text-cyan-500" },
  { name: "React", icon: "⚛️", color: "text-blue-500" },
];

const achievements = [
  { icon: Award, titleKey: "skills.achievements.projects", value: "20+", color: "text-yellow-500" },
  { icon: Star, titleKey: "skills.achievements.years", value: "4+", color: "text-blue-500" },
  { icon: Target, titleKey: "skills.achievements.clients", value: "100%", color: "text-green-500" },
];

const Skills = memo(function Skills() {
  const { t } = useTranslation();

  return (
    <section
      id="skills"
      className="py-20 bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden"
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
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("skills.description")}
          </p>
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.titleKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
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
                            <span className="text-lg">{skill.icon}</span>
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
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.8 + index * 0.04,
                  duration: 0.08,
                  type: "tween",
                  ease: "easeOut",
                }}
                whileHover={{
                  y: -8,
                  scale: 1.12,
                  rotate: index % 2 === 0 ? 3 : -3,
                  boxShadow: "0 20px 40px rgba(99, 102, 241, 0.18)",
                  transition: { duration: 0.12, ease: "easeOut" },
                }}
                whileTap={{ scale: 0.96 }}
                className="group flex items-center gap-3 px-6 py-3 bg-background/50 backdrop-blur-sm rounded-2xl border border-border/50 hover:border-primary/50 transition-[border-color,background-color] duration-300 cursor-default"
              >
                {typeof tool.icon === "string" ? (
                  <span className="text-2xl group-hover:scale-125 group-hover:-rotate-12 transition-all duration-300">
                    {tool.icon}
                  </span>
                ) : (
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.25 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    <tool.icon className={`h-5 w-5 ${tool.color}`} />
                  </motion.div>
                )}
                <span className="font-medium text-sm group-hover:text-primary transition-colors">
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
