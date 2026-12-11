import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { projects } from "../data/projects";
import ProjectCover from "./ProjectCover";
import "../styles/projects.css";

export default function Projects() {
  const { t } = useTranslation();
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
        <div className="space-y-6 sm:space-y-8">
          {projects.map((project, index) => (
            <article key={project.id} aria-labelledby={`card-${project.id}`}>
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
          ))}
        </div>
      </div>
    </section>
  );
}
