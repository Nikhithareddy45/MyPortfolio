"use client";

import { Hero } from "@/components/Home";
import { Navbar } from "@/components/Navbar";
import  Projects  from "@/components/Projects";
import Skills from "@/components/Skills"
import About from "@/components/About";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
export default function Home() {
  return (
   <>
   <div>
      <Navbar/>
      <Hero/>
      <About/>
      <Experience/>
      <Projects/>
      <Skills/>
      <Education/>
      <Contact/>
    </div>
    </>
  );
}
