import React, { type ReactNode } from "react";
import { useInView } from "react-intersection-observer";
import useLiteEffects from "../lib/useLiteEffects";

export default function SectionPanel({ children }: { children: ReactNode }) {
  const liteEffects = useLiteEffects();
  const { ref, inView } = useInView({
    skip: liteEffects,
    rootMargin: "0px 0px -48px 0px",
    triggerOnce: true,
    fallbackInView: true,
  });

  return (
    <div ref={ref} className="section-panel" data-visible={inView}>
      {children}
    </div>
  );
}
