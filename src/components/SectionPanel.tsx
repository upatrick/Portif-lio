import React, { type ReactNode } from "react";
import { useInView } from "react-intersection-observer";
import { useReducedMotion } from "framer-motion";
<<<<<<< HEAD
import { useTranslation } from "react-i18next";
=======
>>>>>>> 1b652389574e8238aef8378c94d622b3a463ce30

export default function SectionPanel({
  children,
  className = "",
<<<<<<< HEAD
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
=======
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const { ref, inView } = useInView({
    skip: !!reduceMotion,
    rootMargin: "0px 0px -64px 0px",
>>>>>>> 1b652389574e8238aef8378c94d622b3a463ce30
    triggerOnce: true,
    fallbackInView: true,
  });

  return (
    <div ref={ref} className={`section-panel ${className}`.trim()} data-visible={inView}>
<<<<<<< HEAD
      {chapter && <div className="section-chapter" aria-hidden="true">
        <span className="section-chapter__number">{chapter.number}</span>
        <span className="section-chapter__line" />
        <span className="section-chapter__label">{t(chapter.labelKey)}</span>
        <span className="section-chapter__dot" />
      </div>}
=======
>>>>>>> 1b652389574e8238aef8378c94d622b3a463ce30
      {children}
    </div>
  );
}
