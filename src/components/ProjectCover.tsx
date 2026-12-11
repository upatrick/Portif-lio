import { Sprout } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { Project } from "../data/projects";

export default function ProjectCover({ project }: { project: Project }) {
  const { t } = useTranslation();
  if (project.image) return (
    <figure className="project-cover project-cover--photo">
      <img src={project.image.src} alt={t(project.image.altKey)} loading="lazy" decoding="async" width={1400} height={933} />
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
