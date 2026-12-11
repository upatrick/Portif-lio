import { IconSeeding as Sprout } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";
import type { Project } from "../data/projects";

export default function ProjectCover({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { t } = useTranslation();
  if (project.image) return (
    <figure className={`project-cover project-cover--photo${project.image.fit === "contain" ? " project-cover--contain" : ""}`}>
      <img src={project.image.src} alt={t(project.image.altKey)} loading={priority ? "eager" : "lazy"} decoding="async" width={project.image.width ?? 1400} height={project.image.height ?? 933} />
      {project.image.illustrative && <figcaption>{t("projects.photos.illustrative")}</figcaption>}
    </figure>
  );
  return (
    <div className={`project-cover project-cover--${project.id}`} aria-hidden="true">
      <div className="project-cover__orbit" />
      <span className="project-cover__label">{project.category === "professional" ? "Johnson & Johnson" : t("projects.groups.personal")}</span>
      <div className="project-cover__wordmark">
        {project.category === "personal" && <Sprout className="mb-3 h-9 w-9" strokeWidth={1.3} />}
        <span>{project.name}</span>
        <span className="project-cover__caption">{t(`projects.items.${project.id}.cover`)}</span>
      </div>
      <span className="project-cover__footer">Patrick Dutra <span>— {t("projects.title")}</span></span>
    </div>
  );
}
