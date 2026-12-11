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
<<<<<<< HEAD
        <SectionPanel chapter={{ number: "01", labelKey: "header.nav.about" }}><About /></SectionPanel>
        <SectionPanel chapter={{ number: "02", labelKey: "header.nav.experience" }}><Experience /></SectionPanel>
        <SectionPanel chapter={{ number: "03", labelKey: "header.nav.projects" }} className="section-panel--projects"><Projects /></SectionPanel>
        <SectionPanel chapter={{ number: "04", labelKey: "header.nav.skills" }}><Skills /></SectionPanel>
        <SectionPanel chapter={{ number: "05", labelKey: "header.nav.contact" }}><Contact /></SectionPanel>
=======
        <SectionPanel><About /></SectionPanel>
        <SectionPanel><Experience /></SectionPanel>
        <SectionPanel className="section-panel--projects"><Projects /></SectionPanel>
        <SectionPanel><Skills /></SectionPanel>
        <SectionPanel><Contact /></SectionPanel>
>>>>>>> 1b652389574e8238aef8378c94d622b3a463ce30
      </div>
    </>
  );
}
