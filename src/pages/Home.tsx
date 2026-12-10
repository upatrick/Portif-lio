import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import SectionPanel from "../components/SectionPanel";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="section-stack">
        <SectionPanel><About /></SectionPanel>
        <SectionPanel><Experience /></SectionPanel>
        <SectionPanel><Projects /></SectionPanel>
        <SectionPanel><Skills /></SectionPanel>
        <SectionPanel><Contact /></SectionPanel>
      </div>
    </>
  );
}
