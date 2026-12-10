import React, { type ReactNode } from "react";
import { useInView } from "react-intersection-observer";

export default function SectionPanel({ children }: { children: ReactNode }) {
  const { ref, inView } = useInView({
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
