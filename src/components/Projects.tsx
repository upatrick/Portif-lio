import { useCardStack } from "../lib/useCardStack";
import { Link } from "react-router-dom";
import { IconArrowUpRight as ArrowUpRight } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { projects } from "../data/projects";
import ProjectCover from "./ProjectCover";
import "../styles/projects.css";

export default function Projects() {
  const { t } = useTranslation();
  const storiesRef = useCardStack<HTMLOListElement>();
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: storiesRef,
    // Measure the whole list, even when it is shorter than the viewport.
    offset: ["start 104px", "end 104px"],
  });

  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="project-eyebrow mb-4">{t("projects.eyebrow")}</p>
            <h2 id="projects-heading" className="text-4xl font-medium tracking-tight sm:text-6xl">{t("projects.title")}</h2>
          </div>
          <p className="max-w-sm text-base leading-7 text-muted-foreground">{t("projects.subtitle")}</p>
        </header>
        <ol ref={storiesRef} className="project-story-list">
          {projects.map((project, index) => (
            <ProjectStory
              key={project.id}
              project={project}
              index={index}
              total={projects.length}
              scrollYProgress={scrollYProgress}
              reduceMotion={reduceMotion}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProjectStory({
  project,
  index,
  total,
  scrollYProgress,
  reduceMotion,
}: {
  project: (typeof projects)[number];
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  reduceMotion: boolean;
}) {
  const { t } = useTranslation();
  const scale = useTransform(scrollYProgress, (progress) => {
    const collapsedSteps = Math.min(Math.max(progress * total - index, 0), total - index - 1);
    return 1 - collapsedSteps * 0.04;
  });

  return (
    <motion.li
      className="project-story-list__item"
      style={{
        scale: reduceMotion ? 1 : scale,
        top: `min(${104 + index * 12}px, 100svh - var(--card-height) - 5rem)`,
        zIndex: index + 1,
      }}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 80px 0px" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <article aria-labelledby={`card-${project.id}`}>
        <Link to={`/projects/${project.slug}`} className="project-story group" aria-labelledby={`card-${project.id} view-${project.id}`}>
          <div className="project-story__copy">
            <div className="flex flex-wrap items-center gap-3">
              <span aria-hidden="true" className="font-mono text-xs text-muted-foreground">0{index + 1} / 03</span>
              <span className={`project-pill ${project.category === "personal" ? "project-pill--personal" : ""}`}>{t(`projects.categories.${project.category}`)}</span>
            </div>
            <div className="mt-10 sm:mt-14">
              <h3 id={`card-${project.id}`} className="text-3xl font-medium tracking-tight sm:text-4xl">{project.name}</h3>
              <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">{t(`projects.items.${project.id}.description`)}</p>
            </div>
            <span id={`view-${project.id}`} className="project-story__cta">{t("projects.view")}<ArrowUpRight aria-hidden="true" size={17} /></span>
          </div>
          <ProjectCover project={project} />
        </Link>
      </article>
    </motion.li>
  );
}
