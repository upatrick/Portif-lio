import { useLayoutEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { IconArrowLeft as ArrowLeft, IconArrowUpRight as ArrowUpRight, IconArrowRight as ArrowRight } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";
import { projects } from "../data/projects";
import ProjectCover from "../components/ProjectCover";
import { Marquee } from "../components/motion/marquee";
import SEO from "../components/SEO";
import "../styles/projects.css";

export default function ProjectDetails() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const heading = useRef<HTMLHeadingElement>(null);
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    heading.current?.focus({ preventScroll: true });
  }, [slug]);

  if (!project) return (
    <div className="project-detail mx-auto max-w-6xl px-5 py-24">
      <h1 ref={heading} tabIndex={-1} className="mb-8 text-4xl">{t("projects.detail.notFound")}</h1>
      <Link className="project-action" to="/#projects"><ArrowLeft aria-hidden="true" size={18} />{t("projects.detail.back")}</Link>
    </div>
  );

  const highlights = project.highlightsKey ? t(project.highlightsKey, { returnObjects: true }) as { title: string; text: string }[] : [];
  return (
    <article className="project-detail mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pt-16" aria-labelledby="project-title">
      <SEO title={`${project.name} | Patrick Dutra`} description={t(`projects.items.${project.id}.description`)} url={`https://patrickdutra.com/projects/${project.slug}`} />
      <div className="mb-12 flex items-center justify-between gap-4">
        <Link to="/#projects" className="project-action"><ArrowLeft size={16} aria-hidden="true" />{t("projects.detail.back")}</Link>
        <span aria-hidden="true" className="font-mono text-xs text-muted-foreground">0{index + 1} / 03</span>
      </div>
      <header className="mb-10 sm:mb-14">
        <p className="project-eyebrow mb-5">{t(`projects.categories.${project.category}`)}</p>
        <h1 ref={heading} tabIndex={-1} id="project-title" className="project-detail__title">{project.name}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{t(`projects.items.${project.id}.description`)}</p>
      </header>
      <ProjectCover project={project} priority />
      <div className="project-detail__content">
        <aside className="min-w-0" aria-label={t("projects.detail.facts")}>
          <dl className="space-y-7">
            <div><dt className="project-eyebrow">{t("projects.detail.context")}</dt><dd className="mt-2 text-sm">{project.category === "professional" ? "Johnson & Johnson" : t("projects.groups.personal")}</dd></div>
            <div><dt className="project-eyebrow">{t("projects.detail.type")}</dt><dd className="mt-2 text-sm">{t(`projects.categories.${project.category}`)}</dd></div>
            {project.technologies.length > 0 && (
              <div>
                <dt className="project-eyebrow">{t("projects.technologies")}</dt>
                <dd className="mt-3">
                  <Marquee gap="0.5rem">
                    {project.technologies.map(tech => (
                      <li className="project-tag" key={tech}>{tech}</li>
                    ))}
                  </Marquee>
                </dd>
              </div>
            )}
          </dl>
          {project.links.map(link => <a className="project-action mt-6" key={link.href} href={link.href}>{t(link.labelKey)}<ArrowUpRight size={16} aria-hidden="true" /></a>)}
        </aside>
        <div className="space-y-12">
          <section aria-labelledby="project-overview">
            <p className="project-eyebrow mb-4" aria-hidden="true">01 /</p>
            <h2 id="project-overview" className="mb-5 text-2xl sm:text-3xl">{t("projects.detail.overview")}</h2>
            <p className="leading-8 text-muted-foreground">{t(`projects.items.${project.id}.overview`)}</p>
          </section>
          {project.contributionKey && <section aria-labelledby="project-contribution" className="border-t border-border pt-10">
            <p className="project-eyebrow mb-4" aria-hidden="true">02 /</p>
            <h2 id="project-contribution" className="mb-5 text-2xl sm:text-3xl">{t("projects.contribution")}</h2>
            <p className="leading-8 text-muted-foreground">{t(project.contributionKey)}</p>
            <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">{highlights.map(item => <div key={item.title}><h3 className="mb-2 text-base font-medium">{item.title}</h3><p className="text-sm leading-7 text-muted-foreground">{item.text}</p></div>)}</div>
          </section>}
        </div>
      </div>
      <Link to={`/projects/${next.slug}`} className="project-next group">
        <div><span className="project-eyebrow">{t("projects.detail.next")}</span><span className="mt-3 block text-3xl tracking-tight sm:text-5xl">{next.name}</span></div>
        <ArrowRight aria-hidden="true" className="h-7 w-7 shrink-0" />
      </Link>
    </article>
  );
}
