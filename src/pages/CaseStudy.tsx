import { useEffect } from "react";
import { motion } from "motion/react";
import Gallery from "../components/Gallery";
import Reveal from "../components/Reveal";
import PixelSprite from "../components/PixelSprite";
import Magnetic from "../components/Magnetic";
import { projects, type Project } from "../data/projects";
import { workHref } from "../router";

export default function CaseStudy({ project }: { project: Project }) {
  const pixel = project.theme === "pixel";
  const lab = project.theme === "lab";
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  useEffect(() => {
    document.title = `${project.name} — case study · Nisa Ünsal`;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") window.location.hash = "work"; };
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); document.title = "Nisa Ünsal · Software Engineer & Creative Developer"; };
  }, [project]);

  const t = pixel
    ? { bg: "bg-night text-parch", mute: "text-parch/65", line: "border-parch/20", accent: "text-gold", title: "font-pixel text-[clamp(2.2rem,8vw,7rem)] [text-shadow:6px_6px_0_#000]", h: "font-pixel text-sm leading-relaxed text-gold", label: "font-pixel text-[9px] leading-relaxed" }
    : lab
      ? { bg: "bg-labpaper text-labink", mute: "text-labink/65", line: "border-labink/25", accent: "text-acidink", title: "font-lab font-extrabold uppercase text-[clamp(3.4rem,13vw,12rem)] leading-[0.82] tracking-[-0.04em] [font-stretch:75%]", h: "font-lab text-4xl font-extrabold [font-stretch:85%]", label: "font-labmono text-[10px] uppercase tracking-[0.12em]" }
      : { bg: "bg-ivory text-ink", mute: "text-[#5c5b57]", line: "border-[#dcd7cd]", accent: "text-[#6b7f70]", title: "font-garamond text-[clamp(3.4rem,11vw,10rem)] leading-[0.9]", h: "font-garamond text-4xl italic", label: "label" };

  return (
    <article className={`min-h-screen ${t.bg}`}>
      <header className="mx-auto max-w-[1440px] px-5 pb-16 pt-32 md:px-10 md:pt-40">
        <a href="#work" className={`${t.label} ${t.mute} inline-flex items-center gap-2 hover:opacity-100`} data-cursor-label="BACK">← All work</a>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
          <motion.h1 className={t.title} initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}>
            {pixel || lab ? project.name : <>Derm<em className={`italic ${t.accent}`}>Assistant</em></>}
          </motion.h1>
          {pixel && (
            <div className="flex items-end gap-4 pb-2" aria-hidden>
              <PixelSprite name="HERO" scale={5} /><PixelSprite name="OWL" scale={4} /><PixelSprite name="GHOST" scale={4} />
            </div>
          )}
        </div>
        <motion.p className={`mt-8 max-w-2xl text-2xl md:text-3xl ${pixel ? "" : lab ? "font-lab font-extrabold [font-stretch:85%]" : "font-garamond italic"}`}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          {project.tagline}
        </motion.p>

        <motion.dl className={`mt-14 grid gap-8 border-t pt-8 sm:grid-cols-2 lg:grid-cols-4 ${t.line}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}>
          <div><dt className={`${t.label} ${t.mute}`}>Year</dt><dd className="mt-2">{project.year}</dd></div>
          <div><dt className={`${t.label} ${t.mute}`}>Role</dt><dd className="mt-2">{project.role}</dd></div>
          <div className="lg:col-span-2"><dt className={`${t.label} ${t.mute}`}>Stack</dt><dd className="mt-2">{project.stack.join(" · ")}</dd></div>
        </motion.dl>
        {project.link && (
          <div className="mt-10">
            <Magnetic>
              <a href={project.link.href} target="_blank" rel="noopener" data-cursor={pixel ? "pixel" : "link"} data-cursor-label="PLAY"
                className={pixel ? "inline-flex bg-gold px-5 py-4 font-pixel text-[10px] text-night shadow-[4px_4px_0_#000]" : "rounded-full bg-ink px-6 py-3 text-paper"}>
                {project.link.label} ↗
              </a>
            </Magnetic>
          </div>
        )}
      </header>

      <section aria-label="Screens" className="pb-24">
        <Gallery shots={project.gallery} theme={project.theme} />
      </section>

      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {project.story.map((s, i) => (
          <section key={s.title} className={`grid gap-6 border-t py-14 md:grid-cols-12 md:py-20 ${t.line}`}>
            <Reveal className="md:col-span-4">
              <span className={`${t.label} ${t.mute}`}>{String(i + 1).padStart(2, "0")}</span>
              <h2 className={`mt-3 ${t.h}`}>{s.title}</h2>
            </Reveal>
            <div className="space-y-5 md:col-span-7 md:col-start-6">
              {s.body.map((p, k) => (
                <Reveal key={k} delay={k * 0.08}><p className={`text-lg leading-relaxed md:text-xl ${k > 0 ? t.mute : ""}`}>{p}</p></Reveal>
              ))}
            </div>
          </section>
        ))}

        <section className={`grid gap-6 border-t py-14 md:grid-cols-12 md:py-20 ${t.line}`}>
          <Reveal className="md:col-span-4">
            <span className={`${t.label} ${t.mute}`}>{String(project.story.length + 1).padStart(2, "0")}</span>
            <h2 className={`mt-3 ${t.h}`}>Key design decisions</h2>
          </Reveal>
          <ul className="md:col-span-7 md:col-start-6">
            {project.decisions.map((d, k) => (
              <Reveal as="li" key={k} delay={k * 0.06} className={`flex gap-5 border-b py-5 ${t.line}`}>
                <span className={`${t.label} ${t.accent} mt-1`}>{pixel ? "▶" : "—"}</span><span className="text-lg">{d}</span>
              </Reveal>
            ))}
          </ul>
        </section>
      </div>

      <a href={workHref(next.slug)} className={`group block border-t ${t.line}`} data-cursor="view" data-cursor-label="NEXT">
        <div className="mx-auto flex max-w-[1440px] items-end justify-between gap-6 px-5 py-20 md:px-10 md:py-28">
          <div>
            <span className={`${t.label} ${t.mute}`}>Next project</span>
            <p className={`mt-4 transition-transform duration-700 group-hover:translate-x-4 ${next.theme === "pixel" ? "font-pixel text-[clamp(1.8rem,6vw,5rem)]" : next.theme === "lab" ? "font-lab font-extrabold uppercase text-[clamp(3rem,9vw,8rem)] leading-none [font-stretch:75%]" : "font-garamond text-[clamp(3rem,9vw,8rem)] italic leading-none"}`}>{next.name}</p>
          </div>
          <span className="text-5xl transition-transform duration-700 group-hover:-rotate-45">→</span>
        </div>
      </a>
    </article>
  );
}
