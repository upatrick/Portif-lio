import React, { type ReactNode } from "react";
import { useInView } from "react-intersection-observer";
import { useReducedMotion } from "framer-motion";

export default function SectionPanel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const { ref, inView } = useInView({
    skip: !!reduceMotion,
    rootMargin: "0px 0px -64px 0px",
    triggerOnce: true,
    fallbackInView: true,
  });

  return (
    <div ref={ref} className={`section-panel ${className}`.trim()} data-visible={inView}>
      {children}
    </div>
  );
}
