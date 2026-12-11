import React, { type ReactNode } from "react";
import { useInView } from "react-intersection-observer";
import { useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function SectionPanel({
  children,
  className = "",
  chapter,
}: {
  children: ReactNode;
  className?: string;
  chapter?: { number: string; labelKey: string };
}) {
  const reduceMotion = useReducedMotion();
  const { t } = useTranslation();
  const { ref, inView } = useInView({
    skip: !!reduceMotion,
    rootMargin: "0px 0px -48px 0px",
    triggerOnce: true,
    fallbackInView: true,
  });

  return (
    <div ref={ref} className={`section-panel ${className}`.trim()} data-visible={inView}>
      {chapter && <div className="section-chapter" aria-hidden="true">
        <span className="section-chapter__number">{chapter.number}</span>
        <span className="section-chapter__line" />
        <span className="section-chapter__label">{t(chapter.labelKey)}</span>
        <span className="section-chapter__dot" />
      </div>}
      {children}
    </div>
  );
}
