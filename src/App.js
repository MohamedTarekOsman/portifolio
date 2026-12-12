import React, { useState, useEffect } from "react";
import Preloader from "../src/components/Pre";
import Navbar from "./components/Navbar";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Footer from "./components/Footer";
import Resume from "./components/Resume/ResumeNew";
import Contact from "./components/contact/Contact";
import Particle from "./components/Particle";
import "./style.css";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

// The site used to be five pages. Those URLs still exist out in the world, so
// they now scroll to the matching section instead of 404ing.
const SECTION_FOR_PATH = {
  "/skills": "skills",
  "/about": "about",
  "/project": "projects",
  "/projects": "projects",
  "/resume": "resume",
  "/contact": "contact",
};

function App() {
  const [load, updateLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      updateLoad(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (load) return undefined;

    const path = window.location.pathname.replace(/\/+$/, "") || "/";
    const hash = window.location.hash.replace("#", "");
    const target = SECTION_FOR_PATH[path] || hash;
    if (!target) return undefined;

    const frame = requestAnimationFrame(() => {
      const element = document.getElementById(target);
      if (!element) return;
      element.scrollIntoView({ behavior: "auto", block: "start" });
      if (SECTION_FOR_PATH[path]) {
        window.history.replaceState(null, "", `/#${target}`);
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [load]);

  return (
    <>
      <Preloader load={load} />
      <div className="App" id={load ? "no-scroll" : "scroll"}>
        <div className="bg-particles" aria-hidden="true">
          <Particle />
        </div>
        <Navbar />
        <main>
          <Home />
          <About />
          <Experience />
          <Projects />
          <Resume />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
