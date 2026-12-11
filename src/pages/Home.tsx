import React, { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import About from "../components/About";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import SectionPanel from "../components/SectionPanel";

export default function Home() {
  const { hash } = useLocation();
  useLayoutEffect(() => {
    if (!hash) return;
    const section = document.getElementById(hash.slice(1));
    section?.scrollIntoView({ behavior: "instant", block: "start" });
    const heading = section?.querySelector<HTMLElement>("h1, h2");
    heading?.setAttribute("tabindex", "-1");
    heading?.focus({ preventScroll: true });
  }, [hash]);
  return (
    <>
      <Hero />
      <div className="section-stack">
        <SectionPanel><About /></SectionPanel>
        <SectionPanel><Experience /></SectionPanel>
        <SectionPanel className="section-panel--projects"><Projects /></SectionPanel>
        <SectionPanel><Skills /></SectionPanel>
        <SectionPanel><Contact /></SectionPanel>
      </div>
    </>
  );
}
