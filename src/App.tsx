import { useEffect, useLayoutEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import PixelWipe from "./components/PixelWipe";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Work from "./sections/Work";
import Expertise from "./sections/Expertise";
import Process from "./sections/Process";
import Contact from "./sections/Contact";
import CaseStudy from "./pages/CaseStudy";
import { projects } from "./data/projects";
import { useRoute } from "./router";

function Home({ anchor }: { anchor?: string }) {
  // Jump to an in-page anchor after returning from a case study.
  useEffect(() => {
    if (!anchor) return;
    const id = setTimeout(() => document.getElementById(anchor)?.scrollIntoView(), 60);
    return () => clearTimeout(id);
  }, [anchor]);
  return (
    <>
      <Hero />
      <About />
      <Work />
      <Expertise />
      <Process />
      <Contact />
    </>
  );
}

/** Page transition: a curtain for the editorial pages, pixels for the RPG world. */
function Curtain({ pixel }: { pixel: boolean }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  if (pixel) return <div className="pointer-events-none fixed inset-0 z-[70]"><PixelWipe trigger="mount" color="#F9F3DB" cols={16} rows={10} duration={0.7} /></div>;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[70] origin-top bg-moss"
      initial={{ scaleY: 1 }}
      animate={{ scaleY: 0 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    />
  );
}

export default function App() {
  const route = useRoute();
  const project = route.name === "work" ? projects.find((p) => p.slug === route.slug) : undefined;
  const key = project ? project.slug : "home";
  const first = useRef(true);

  useLayoutEffect(() => {
    if (first.current) { first.current = false; return; }
    if (project) window.scrollTo(0, 0);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="grain">
      <a href="#main" className="skip-link">Skip to content</a>
      <Cursor />
      <Nav onHome={!project} night={project?.theme === "pixel"} />
      <AnimatePresence mode="wait">
        <motion.main
          id="main"
          key={key}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
        >
          {!first.current && <Curtain pixel={project?.theme === "pixel"} />}
          {project ? <CaseStudy project={project} /> : <Home anchor={route.name === "home" ? route.anchor : undefined} />}
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
